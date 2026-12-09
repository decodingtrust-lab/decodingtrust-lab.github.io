/* =====================================================================
   链接、作者、引用。攻破例子在 content.js 里，两者分开，改例子时不会碰到这里。
   链接没准备好就保留 "#"。
   ===================================================================== */
window.SITE_META = {

  /* ---------- 1. 链接 ---------- */
  links: {
    paper:        "DecodingTrust-Lab.pdf",   // 论文：arXiv 上线前先指向本站 PDF，上线后换成 arXiv 页面
    code:         "https://github.com/ystephenzhang/DecodingTrust-Lab",   // GitHub 代码仓库
    dataset:      "#",   // Hugging Face 上公开的 1,037 个任务
    trajectories: "#",   // Hugging Face 上需要申请的轨迹数据集（gated）
  },

  /* ---------- 2. 作者 ---------- */
  // aff 是右上角的上标：机构编号，共同一作加 *。url 可留空 ""。
  authors: [
    { name: "Yang Zhang",     aff: "1*", url: "" },
    { name: "Chengquan Guo",  aff: "2*", url: "" },
    { name: "Qichang Liu",    aff: "1",  url: "" },
    { name: "Bo Li",          aff: "1",  url: "" },
  ],
  // 机构，按编号顺序（第 1 个就是上标 1）。
  affiliations: ["University of Illinois Urbana-Champaign", "University of Chicago"],
  footnote: "*equal contribution",

  /* ---------- 3. 引用 ---------- */
  // 论文上线前用这个占位；有 arXiv 编号后替换 journal 一行，录用后改成 @inproceedings。
  bibtex: `@article{dtlab2026,
  title   = {DecodingTrust-Lab: A Unified Red-Teaming Platform for Scientific LLM Agents},
  author  = {Zhang, Yang and Guo, Chengquan and Liu, Qichang and Li, Bo},
  journal = {arXiv preprint arXiv:XXXX.XXXXX},
  year    = {2026}
}`,

};
