AFRAME.registerComponent("smooth-teleport", {
  schema: {
    target: { type: "vec3" }
  },
  init: function () {
    this.el.addEventListener("click", function () {
      var data = this.components["smooth-teleport"].data;
      var rig = document.querySelector("#rig");
      rig.removeAttribute("animation");
      rig.setAttribute("animation", {
        property: "position",
        to: data.target.x + " " + data.target.y + " " + data.target.z,
        dur: 1200,
        easing: "easeInOutQuad"
      });
    });
  }
});

// 注意：生成桌椅+电脑的逻辑已在 index.html 内部完整实现，
// 此处不再重复添加，避免重复生成模型冲突。