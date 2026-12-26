function getCookieValue(name) {
  let result = document.cookie.match("(^|[^;]+)s*" + name + "s*=s*([^;]+)");
  return result ? result.pop() : "";
}

var userID = getCookieValue("CustomerNumber");
var userName = getCookieValue("CustomerName");

var pageName = window.location.pathname.split("/").pop().split(".")[0];
var pageUrl = window.location.href;

var urlParams = new URLSearchParams(window.location.search);
var urlSku = urlParams.get("SKUID") || urlParams.get("skuID") || urlParams.get("skuid") || urlParams.get("SKU") || urlParams.get("sku");

var productId = document.querySelector(".js-addcart-detail")?.getAttribute("data-product-id") || "";
var productName = document.querySelector(".js-name-detail")?.innerText || "";
var productPrice = document.querySelector(".mtext-106")?.innerText || "";

var skuText = "";
document.querySelectorAll("span").forEach(function (el) {
  var text = el.innerText || "";
  if (text.indexOf("SKU:") !== -1) {
    skuText = text.replace("SKU:", "").trim();
  }
});

var finalSku = urlSku || skuText || productId || "GS001";
if (!productId) productId = finalSku;

var productKeyMap = {
  "Essential Cotton Crew Tee": ["white","t-shirt","casual wear","short sleeves","cotton","women"],
  "Tailored Poplin Shirt": ["white","shirt","button-up","collared","formal wear","women"],
  "Gingham Short-Sleeve Shirt": ["blue","checkered","gingham","shirt","short sleeves","men"],
  "Classic Trench Coat": ["olive","green","coat","fur-lined collar","belted","outerwear","women"],
  "Washed Denim Overshirt": ["grey","denim","shirt","pockets","long sleeves","women"],
  "Vintage Inspired Classic": ["black","watch","analog","leather strap","rose gold","minimalist design"],
  "Houndstooth Tailored Blazer": ["grey","blazer","houndstooth","checkered","tailoring","women"],
  "Cactus Print Tee": ["white","t-shirt","cactus","print","short sleeves","women"],
  "Converse All Star Hi Plimsolls": ["black","sneakers","canvas","high-top","shoes","unisex"],
  "Fitted Crop Tee": ["black","t-shirt","crop top","fitted","short sleeves","women"],
  "Sky Gingham Oxford Shirt": ["blue","gingham","shirt","long sleeves","checkered","men"],
  "Full-Grain Leather Belt": ["brown","leather","accessories","silver","buckle"],
  "Rolled-Sleeve Scoop Tee": ["white","t-shirt","scoop neck","casual wear","short sleeves","women"],
  "Rose Embroidered Crop Top": ["black","top","rose","embroidered","cropped","women"],
  "Mini Silver Mesh Watch": ["black","silver","watch","analog","mesh strap","minimalist design"],
  "Drapey Scoop-Neck Tee": ["grey","black","t-shirt","casual wear","short sleeves","women"],
  "Roll-Top Canvas Backpack": ["grey","backpack","canvas","roll-top","laptop","bags","unisex"],
  "Olive City Backpack": ["olive","green","backpack","neoprene","gold","bags","women"],
  "Leather Platform Ankle Boots": ["black","boots","leather","platform","ankle boots","shoes","women"],
  "Windowpane Wool Blazer": ["charcoal","grey","blazer","windowpane","checkered","wool","tailoring","men"],
  "Sherpa-Lined Denim Jacket": ["blue","denim","jacket","sherpa","outerwear","men"],
};
var productKeys = productKeyMap[productName] || [];

var digitalData = {
  account: {
    userId: userID,
    userName: userName,
    Age: "age",
    Email: "email",
  },
  page: {
    pageName: pageName,
    pageType: "PDP",
    pageUrl: window.location.href,
  },
  product: {
    id: productId,
    productId: productId,
    SKUID: finalSku,
    skuID: finalSku,
    sku: finalSku,
    name: productName,
    price: productPrice,
    Keywords: productKeys,
  },
};
