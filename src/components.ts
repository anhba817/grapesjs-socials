import { type Editor } from "grapesjs";

const SOCIAL_GROUP = "social-group";
const SOCIAL_ELEMENT = "social-element";

export default (editor: Editor, _opts = {}) => {
  const domc = editor.DomComponents;

  domc.addType(SOCIAL_GROUP, {
    isComponent: (el) =>
      el?.classList?.contains("gjs-social-group")
        ? { type: SOCIAL_GROUP }
        : undefined,
    model: {
      defaults: {
        name: "Social Group",
        tagName: "div",
        attributes: { class: "gjs-social-group" },
        styles: `
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          align-items: center;
        `,
        droppable: `[data-gjs-type="${SOCIAL_ELEMENT}"]`,
        stylable: [
          "gap",
          "justify-content",
          "align-items",
          "flex-wrap",
          "padding",
          "padding-top",
          "padding-right",
          "padding-bottom",
          "padding-left",
          "margin",
          "margin-top",
          "margin-right",
          "margin-bottom",
          "margin-left",
          "background-color",
          "border",
          "border-radius",
        ],
        components: [
          {
            type: SOCIAL_ELEMENT,
            attributes: { href: "#", title: "Facebook" },
            content: "Facebook",
          },
          {
            type: SOCIAL_ELEMENT,
            attributes: { href: "#", title: "Twitter" },
            content: "Twitter",
          },
        ],
      },
    },
  });

  domc.addType(SOCIAL_ELEMENT, {
    isComponent: (el) =>
      el?.classList?.contains("gjs-social-element")
        ? { type: SOCIAL_ELEMENT }
        : undefined,
    model: {
      defaults: {
        name: "Social Element",
        tagName: "a",
        attributes: {
          class: "gjs-social-element",
          href: "#",
        },
        content: "Social",
        draggable: `[data-gjs-type="${SOCIAL_GROUP}"]`,
        droppable: false,
        editable: true,
        highlightable: true,
        traits: [
          {
            type: "text",
            label: "Link",
            name: "href",
          },
          {
            type: "text",
            label: "Title",
            name: "title",
          },
        ],
        stylable: [
          "color",
          "background-color",
          "padding",
          "padding-top",
          "padding-right",
          "padding-bottom",
          "padding-left",
          "margin",
          "margin-top",
          "margin-right",
          "margin-bottom",
          "margin-left",
          "font-size",
          "font-weight",
          "border",
          "border-radius",
        ],
        styles: `
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 36px;
          min-height: 36px;
          padding: 8px 12px;
          text-decoration: none;
          border-radius: 6px;
          background-color: #f1f3f5;
          color: #111;
        `,
      },
    },
  });
};
