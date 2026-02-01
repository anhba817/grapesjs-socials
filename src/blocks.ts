import { type Editor } from "grapesjs";
export default (editor: Editor, opts = {}) => {
  const bm = editor.BlockManager;

  bm.add("social-group", {
    label: "Social Group",
    category: "Social",
    media: `<svg viewBox="0 0 24 24" width="22" height="22" xmlns="http://www.w3.org/2000/svg">
      <path fill="currentColor" d="M5 4H19V8H5zM5 10H15V14H5zM5 16H19V20H5z" />
    </svg>`,
    content: {
      type: "social-group",
    },
  });

  bm.add("social-element", {
    label: "Social Element",
    category: "Social",
    media: `<svg viewBox="0 0 24 24" width="22" height="22" xmlns="http://www.w3.org/2000/svg">
      <path fill="currentColor" d="M12 3L4 9V21H10V15H14V21H20V9" />
    </svg>`,
    content: {
      type: "social-element",
    },
  });
};
