// ─── WhatsApp 联系配置（替换此号码即可全局生效）─────────────────────
export const WHATSAPP_NUMBER = "60198189619";

export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_MESSAGES = {
  general: "您好，我看到您的电子名片，想咨询一下宣传服务，请问方便了解一下吗？",
  service1: "您好，我想咨询【广告文案代写与整理】这项服务，谢谢。",
  service2: "您好，我想咨询【海报 / 宣传图翻新排版】这项服务，谢谢。",
  service3: "您好，我想咨询【手机电子名片 / 价目表网页】这项服务，谢谢。",
};

export const SERVICES = [
  {
    id: "copywriting",
    name: "广告文案代写与整理",
    price: "RM 50",
    unit: "/ 3篇",
    description: "适合 FB / 小红书 / WhatsApp 群发，支持语音转顺畅文案与中英双语润色",
    icon: "pen" as const,
    cta: WA_MESSAGES.service1,
    features: ["语音转顺畅文案", "中英双语润色", "适合社媒群发"],
  },
  {
    id: "poster",
    name: "海报 / 宣传图翻新排版",
    price: "RM 80",
    unit: "/ 张",
    description: "针对手机阅读优化版面与清晰度，重点信息一眼看懂",
    icon: "image" as const,
    cta: WA_MESSAGES.service2,
    features: ["手机阅读优化", "重点信息突出", "快速交付"],
  },
  {
    id: "vcard",
    name: "手机电子名片 / 价目表网页",
    price: "RM 180",
    unit: " 起",
    description: "专属单页展示 + 一键跳转 WhatsApp 下单，适合上门服务、销售与小店老板",
    icon: "smartphone" as const,
    cta: WA_MESSAGES.service3,
    features: ["专属单页展示", "一键跳 WhatsApp", "链接即点即看"],
    highlighted: true,
  },
];

export const STEPS = [
  {
    step: "第一步",
    title: "发资料",
    description: "店名、服务项目、价格、WhatsApp 号码",
    icon: "send" as const,
  },
  {
    step: "第二步",
    title: "出样稿",
    description: "快速生成手机端预览链接，按需微调",
    icon: "eye" as const,
  },
  {
    step: "第三步",
    title: "上线交付",
    description: "拿到专属链接，直接放进朋友圈、FB 主页或发给客户",
    icon: "rocket" as const,
  },
];
