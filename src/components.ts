import { type Editor } from "grapesjs";

const SOCIAL_GROUP = "social-group";
const SOCIAL_ELEMENT = "social-element";

const createIcon = (inner: string, color: string) =>
  `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner.replace(
    /currentColor/g,
    color,
  )}</svg>`;

const SOCIALS = {
  facebook: {
    label: "Facebook",
    color: "#1877F2",
    icon: createIcon(
      '<path fill="currentColor" d="M14 4h-2.8C9.4 4 8 5.4 8 7.2V10H6v3h2v8h3.4v-8h2.7l.6-3h-3.3V7.6c0-.4.3-.6.7-.6H14z" />',
      "#1877F2",
    ),
  },
  twitter: {
    label: "Twitter",
    color: "#1DA1F2",
    icon: createIcon(
      '<path fill="currentColor" d="M21 6.5c-.7.4-1.4.6-2.2.8a3.6 3.6 0 0 0-6.2 3v.7A9.8 9.8 0 0 1 4 6.2a3.6 3.6 0 0 0 1.1 4.8 3.4 3.4 0 0 1-1.6-.5v.1a3.6 3.6 0 0 0 2.9 3.5c-.3.1-.6.1-.9.1h-.6a3.6 3.6 0 0 0 3.3 2.4 7.2 7.2 0 0 1-4.4 1.5A10.1 10.1 0 0 0 8.4 20c6.5 0 10.1-5.4 10.1-10.1v-.5c.7-.6 1.3-1.3 1.8-2.1Z" />',
      "#1DA1F2",
    ),
  },
  google: {
    label: "Google",
    color: "#4285F4",
    icon: createIcon(
      '<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2" fill="none" />' +
        '<path fill="currentColor" d="M12 11.5h7a7.5 7.5 0 0 1-7 7.5c-4.3 0-7.5-3.5-7.5-7.5s3.2-7.5 7.5-7.5c1.8 0 3.5.6 4.8 1.7l-1.8 2c-.9-.7-2-1.1-3-1.1a4.5 4.5 0 0 0 0 9c1.6 0 3-1 3.5-2.4H12z" />',
      "#4285F4",
    ),
  },
  instagram: {
    label: "Instagram",
    color: "#E4405F",
    icon: createIcon(
      '<rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" stroke-width="2" fill="none" />' +
        '<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" fill="none" />' +
        '<circle cx="17" cy="7" r="1" fill="currentColor" />',
      "#E4405F",
    ),
  },
  web: {
    label: "Website",
    color: "#111111",
    icon: createIcon(
      '<circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.8" fill="none" />' +
        '<path d="M3.5 12h17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />' +
        '<path d="M12 3.5c2.2 2.2 3.5 5.3 3.5 8.5S14.2 18.3 12 20.5 8.5 17.7 8.5 12 9.8 5.7 12 3.5Z" stroke="currentColor" stroke-width="1.5" fill="none" />',
      "#111111",
    ),
  },
  youtube: {
    label: "YouTube",
    color: "#FF0000",
    icon: createIcon(
      '<rect x="3" y="7" width="18" height="10" rx="3" stroke="currentColor" stroke-width="2" fill="none" />' +
        '<path fill="currentColor" d="m11 10 5 2-5 2z" />',
      "#FF0000",
    ),
  },
  pinterest: {
    label: "Pinterest",
    color: "#E60023",
    icon: createIcon(
      '<path fill="currentColor" d="M12 4c-3.3 0-5.8 2.4-5.8 5.6 0 2.2 1.1 3.7 2.4 4.3l-1 4.8 2.3.7 1.1-5c2 .1 4.6-1.4 4.6-4.2 0-3-2.3-6.2-3.6-6.2Zm.2 2.7c1 0 2.2 1.8 2.2 3.1 0 1.6-1.4 2.3-2.5 2.3h-.4l.4-2.6c-.5-.3-.8-.9-.8-1.5 0-.9.4-1.3 1.1-1.3Z" />',
      "#E60023",
    ),
  },
  linkedin: {
    label: "LinkedIn",
    color: "#0A66C2",
    icon: createIcon(
      '<rect x="3.5" y="3.5" width="17" height="17" rx="2" stroke="currentColor" stroke-width="2" fill="none" />' +
        '<circle cx="8" cy="10" r="1.2" fill="currentColor" />' +
        '<rect x="6.8" y="11.5" width="2.4" height="6.5" fill="currentColor" />' +
        '<path fill="currentColor" d="M13 11.5h1.9a3 3 0 0 1 3.1 3v3.5H15.6v-3.1c0-.8-.5-1.4-1.5-1.4s-1.1.6-1.1 1.3v3.2H11v-6.5h2Z" />',
      "#0A66C2",
    ),
  },
  snapchat: {
    label: "Snapchat",
    color: "#FFFC00",
    icon: createIcon(
      '<path d="M8 15V9a4 4 0 0 1 8 0v6" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" />' +
        '<path d="M8 16c-1.3 0-2.2-.6-2.8-1.4.5 1.8-.7 2.6-2.2 2.9 1.3.6 2.7.7 3.8 1.6.8.6 1.5 1.3 2.4 1.3.8 0 1.5-.4 2.4-.4s1.6.4 2.4.4c.9 0 1.6-.7 2.4-1.3 1-.8 2.4-1 3.8-1.6-1.5-.3-2.7-1.1-2.3-2.9-.7.8-1.6 1.4-2.9 1.4" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" />' +
        '<circle cx="10" cy="11" r=".6" fill="currentColor" />' +
        '<circle cx="14" cy="11" r=".6" fill="currentColor" />',
      "#FFFC00",
    ),
  },
  vimeo: {
    label: "Vimeo",
    color: "#1AB7EA",
    icon: createIcon(
      '<path fill="currentColor" d="M20.4 8.6c-.1-2.6-2-2.8-3.4-2.7-1.4.1-2.5.7-2.8 2a23 23 0 0 1-1.8 3.5c-.4-.9-.8-1.7-1.2-2.4C10.2 6.5 9.4 5.5 7.7 5.6c-2.2 0-3.9 1.9-3.8 3.6.1 2.1 2.3 5.2 3.1 6.6.9 1.4 1.7 2.7 3.4 2.6 2-.1 3.4-2.5 4.6-4.2 1.1-1.7 2.6-3.9 2.8-6.2Z" />',
      "#1AB7EA",
    ),
  },
  tumblr: {
    label: "Tumblr",
    color: "#36465D",
    icon: createIcon(
      '<path fill="currentColor" d="M15 7h-2.6V5.2c0-.7.4-1 1-1H15V2h-2c-2.2 0-3.8 1.6-3.8 3.8V7H7.5v2.7h1.7V17c0 2.6 1.8 4.1 4.5 4 1.2 0 2.5-.3 3.3-.7l-.7-2.7c-.6.3-1.2.4-1.7.4-1 0-1.6-.5-1.6-1.5V9.7H15z" />',
      "#36465D",
    ),
  },
  github: {
    label: "GitHub",
    color: "#24292F",
    icon: createIcon(
      '<path d="M9 21.5v-2.8c0-.9.2-1.4.8-2-2.7-.3-5.3-1.4-5.3-6a4.7 4.7 0 0 1 1.3-3.2 4.3 4.3 0 0 1 .1-3.1s1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0C17.5 4.1 18.5 4.4 18.5 4.4a4.3 4.3 0 0 1 .1 3.1 4.7 4.7 0 0 1 1.3 3.2c0 4.6-2.6 5.7-5.3 6 .6.6.8 1.1.8 2v2.8" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" />' +
        '<path d="M8 17.7c-.6.3-1.5.4-2.3.1-.8-.3-1.3-1-1.6-1.7m12 1.6c.6.3 1.5.4 2.3.1.8-.3 1.3-1 1.6-1.7" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" />',
      "#24292F",
    ),
  },
  soundcloud: {
    label: "SoundCloud",
    color: "#FF7700",
    icon: createIcon(
      '<path d="M6.5 16.5a3.5 3.5 0 0 1 4.2-5.6 4.2 4.2 0 0 1 8.2 1.5c2.1.2 3.6 1.8 3.6 3.7 0 2-1.6 3.7-3.8 3.7H7.5A3.5 3.5 0 0 1 4 16.5c0-.5.1-1 .3-1.4" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />' +
        '<rect x="5" y="10" width="1.2" height="8" fill="currentColor" />' +
        '<rect x="7" y="9" width="1.2" height="9" fill="currentColor" />' +
        '<rect x="9" y="8.5" width="1.2" height="9.5" fill="currentColor" />',
      "#FF7700",
    ),
  },
  medium: {
    label: "Medium",
    color: "#02B875",
    icon: createIcon(
      '<path fill="currentColor" d="M6 8.3c0-.5-.2-1-.6-1.4L3.5 5h6l3.1 6.7L15.6 5h5l-1.6 2.4c-.2.3-.3.6-.3 1v9.3c0 .5.2.9.6 1.2l1.3 1.1h-6l-3.3-6.8L8.3 19h-5l1.7-2.2c.3-.4.5-.8.5-1.3Z" />',
      "#02B875",
    ),
  },
  dribbble: {
    label: "Dribbble",
    color: "#EA4C89",
    icon: createIcon(
      '<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2" fill="none" />' +
        '<path d="M5.6 9.5c5.4-1.4 9.8-.5 12.7 1.2" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" />' +
        '<path d="M9 4.5c1.9 2.3 3.8 5.3 5.4 9.9" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" />' +
        '<path d="M18.5 14.5c-2.5-.7-5.2-.8-8.8 1.7" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" />',
      "#EA4C89",
    ),
  },
  xing: {
    label: "Xing",
    color: "#026466",
    icon: createIcon(
      '<path fill="currentColor" d="M7.2 6.5H3l4.1 7-2.5 4.5h4L11 13z" />' +
        '<path fill="currentColor" d="M21 4h-4l-4.2 7.2 2.7 4.8h4l-2.9-4.8z" />',
      "#026466",
    ),
  },
} as const;

type SocialType = keyof typeof SOCIALS;
const SOCIAL_OPTIONS = Object.keys(SOCIALS) as SocialType[];
const getSocialInfo = (type?: string) =>
  SOCIALS[(type as SocialType) || "web"] ?? SOCIALS.web;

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
            attributes: { href: "#" },
            socialType: "facebook",
          },
          {
            type: SOCIAL_ELEMENT,
            attributes: { href: "#" },
            socialType: "twitter",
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
        socialType: "facebook" as SocialType,
        draggable: `[data-gjs-type="${SOCIAL_GROUP}"]`,
        droppable: false,
        editable: false,
        highlightable: true,
        traits: [
          {
            type: "select",
            label: "Social",
            name: "socialType",
            options: SOCIAL_OPTIONS.map((type) => ({
              id: type,
              label: SOCIALS[type].label,
            })),
          },
          {
            type: "text",
            label: "Link",
            name: "href",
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
          "width",
          "height",
        ],
        style: {
          display: "inline-flex",
          "align-items": "center",
          "justify-content": "center",
          "min-width": "40px",
          "min-height": "40px",
          padding: "8px",
          "text-decoration": "none",
          "font-size": "36px",
          "line-height": 0,
          "border-radius": "6px",
          "background-color": "#f1f3f5",
          color: "#111",
        },
      },
      init() {
        this.handleSocialChange = this.handleSocialChange.bind(this);
        this.on("change:socialType", this.handleSocialChange);
        this.handleSocialChange();
      },
      handleSocialChange() {
        const socialType = this.get("socialType") as SocialType;
        const type = SOCIALS[socialType] ? socialType : "web";
        if (socialType !== type) {
          this.set({ socialType: type }, { silent: true });
        }
        const { icon, label } = getSocialInfo(type);
        this.components(icon);
        this.addAttributes({
          title: label,
          "aria-label": label,
          "data-social-type": type,
        });
      },
    },
  });
};
