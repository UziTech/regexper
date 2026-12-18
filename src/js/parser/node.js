// Factory for all nodes in the parse tree. Canopy extends each parsed node
// with one of the node-type objects created by this helper.
import Snap from 'snapsvg-cjs';
import util from '../util.js';

export function createParserType(config) {
  const { type, getAnchor, setup, render, ...node } = config;
  return {
    ...node,

    config,

    type,

    _render: render || (() => {
      // eslint-disable-next-line no-console
      console.log(`No render defined for ${type}`);
    }),
    _setup: setup || (() => {}),
    _getAnchor: getAnchor || (() => ({})),

    // The anchor defines the points on the left and right of the rendered node
    // that the centerline of the rendered expression connects to. For most
    // nodes, this element will be defined by the normalizeBBox method in
    // [Util](../util.html).
    getAnchor() {
      if (this.proxy) {
        return this.proxy.getAnchor();
      } else {
        return this._getAnchor();
      }
    },

    // Returns the bounding box of the container with the anchor included.
    getBBox() {
      return {
        ...util.normalizeBBox(this.container.getBBox()),
        ...this.getAnchor(),
      };
    },

    // Transforms the container.
    //
    // - __matrix__ - A matrix transform to be applied. Created using Snap.svg.
    transform(matrix) {
      return this.container.transform(matrix);
    },

    // Returns a Promise that will be resolved with the provided value. If the
    // render is cancelled before the Promise is resolved, then an exception will
    // be thrown to halt any rendering.
    //
    // - __value__ - Value to resolve the returned promise with.
    async deferredStep(value) {
      await util.tick();

      if (this.state.cancelRender) {
        throw 'Render cancelled';
      }

      return value;
    },

    // Prepare the node for rendering.
    //
    // - __state__ - The current [ParserState](./parser_state.html).
    setup(state) {
      this.state = state;
      this._setup();
    },

    // Render this node.
    //
    // - __container__ - Optional element to render this node into. A container
    //    must be specified, but if it has already been set, then it does not
    //    need to be provided to render.
    async render(container) {
      if (container) {
        this.container = container;
      }
      this.container.addClass(type);

      if (this.proxy) {
        // For nodes that proxy to a child node, just render the child.
        return this.proxy.render(this.container);
      }

      // Non-proxied nodes call their _render method (defined by the node-type
      // module).
      this.state.renderCounter++;
      await this._render();
      this.state.renderCounter--;
      return this;
    },

    // Renders a label centered within a rectangle which can be styled. Returns
    // a Promise which will be resolved with the SVG group the rect and text are
    // rendered in.
    //
    // - __text__ - String or array of strings to render as a label.
    async renderLabel(text) {
      const group = this.container.group()
        .addClass('label');
      const rect = group.rect();
      const label = group.text(0, 0, [text].flat());

      await this.deferredStep();

      const box = label.getBBox();
      const margin = 5;

      label.transform(Snap.matrix()
        .translate(margin, box.height / 2 + 2 * margin));

      rect.attr({
        width: box.width + 2 * margin,
        height: box.height + 2 * margin,
      });

      return group;
    },

    // Renders a labeled box around another SVG element. Returns a Promise.
    //
    // - __text__ - String or array of strings to label the box with.
    // - __content__ - SVG element to wrap in the box.
    // - __options.padding__ - Pixels of padding to place between the content and
    //    the box.
    async renderLabeledBox(text, content, options = {}) {
      const label = this.container.text(0, 0, [text].flat())
        .addClass(`${type}-label`);
      const box = this.container.rect()
        .addClass(`${type}-box`)
        .attr({
          rx: 3,
          ry: 3,
        });

      options = {
        padding: 0,
        ...options,
      };

      this.container.prepend(label);
      this.container.prepend(box);

      await this.deferredStep();

      const labelBox = label.getBBox();
      const contentBox = content.getBBox();
      const boxWidth = Math.max(contentBox.width + options.padding * 2, labelBox.width);
      const boxHeight = contentBox.height + options.padding * 2;

      label.transform(Snap.matrix()
        .translate(0, labelBox.height));

      box
        .transform(Snap.matrix()
          .translate(0, labelBox.height))
        .attr({
          width: boxWidth,
          height: boxHeight,
        });

      content.transform(Snap.matrix()
        .translate(boxWidth / 2 - contentBox.cx, labelBox.height + options.padding));
    },
  };
}
