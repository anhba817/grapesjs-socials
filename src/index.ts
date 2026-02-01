import { type Editor } from "grapesjs";
import loadComponents from "./components";
import loadBlocks from "./blocks";

export default (editor: Editor, opts = {}) => {
  const options = {
    ...{
      // default options
    },
    ...opts,
  };

  // Add components
  loadComponents(editor, options);
  // Add blocks
  loadBlocks(editor, options);
};
