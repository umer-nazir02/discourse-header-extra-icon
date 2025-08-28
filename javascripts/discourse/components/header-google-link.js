import Component from "@ember/component";
import { action } from "@ember/object";
import discourseComputed from "discourse-common/utils/decorators";

export default Component.extend({
  classNames: ["header-google-link-wrapper"],
  
  init() {
    this._super(...arguments);
    console.log("[Header Google Link] Component init called");
  },

  willDestroyElement() {
    console.log("[Header Google Link] Component will destroy");
    this._super(...arguments);
  },

  @action
  openGoogle() {
    console.log("[Header Google Link] Button clicked, opening Google");
    window.open("https://google.com", "_blank");
  }
});