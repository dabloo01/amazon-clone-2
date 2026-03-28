const baseDescription = (title) => `
${title}

✨ Key Benefits:
• Boosts daily energy and reduces fatigue  
• Strengthens immunity and overall wellness  
• Supports brain, heart & muscle function  
• Helps maintain healthy skin, hair & nails  

💊 Composition:
• Rich in essential vitamins (A, B-complex, C, D, E)  
• Includes Zinc, Magnesium & Iron  
• Fast absorption formula  

👨‍⚕️ Usage:
• Take 1 tablet daily after meal  

⚠️ Safety:
• Do not exceed recommended dosage  
• Store in a cool & dry place  
`;

const baseImages = (image) => [image, image, image];

const products = [

{
id:1,
title:"Ace Blend Multivitamin Tablets for Women | Pack of 60",
price:949,
mrp:1199,
discount:21,
coupon:2,
reviews:"18",
bought:"500+ bought",
delivery:"2 days",
category:"women",
stock:20,
image:"https://m.media-amazon.com/images/I/61VuVU94RnL._AC_UL320_.jpg",
images: baseImages("https://m.media-amazon.com/images/I/61VuVU94RnL._AC_UL320_.jpg"),
description: baseDescription("Ace Blend Multivitamin Tablets for Women")
},

{
id:2,
title:"Carbamide Forte Multivitamin for Men Gym",
price:664,
mrp:1065,
discount:38,
coupon:5,
reviews:"7.4k",
bought:"1K+ bought",
delivery:"2 days",
category:"men",
stock:15,
image:"https://m.media-amazon.com/images/I/71TPda7cwUL._AC_UL320_.jpg",
images: baseImages("https://m.media-amazon.com/images/I/71TPda7cwUL._AC_UL320_.jpg"),
description: baseDescription("Carbamide Forte Multivitamin for Men")
},

{
id:3,
title:"Opti Woman Daily Multivitamin | 60 Tabs",
price:539,
mrp:549,
discount:2,
coupon:5,
reviews:"3",
bought:"Popular",
delivery:"3 days",
category:"women",
stock:10,
image:"https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_UL320_.jpg",
images: baseImages("https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_UL320_.jpg"),
description: baseDescription("Opti Woman Multivitamin")
},

{
id:4,
title:"Opti Man Daily Multivitamin | 60 Tabs",
price:539,
mrp:549,
discount:2,
coupon:5,
reviews:"2",
bought:"Popular",
delivery:"3 days",
category:"men",
stock:12,
image:"https://m.media-amazon.com/images/I/61y2VVWcGBL._AC_UL320_.jpg",
images: baseImages("https://m.media-amazon.com/images/I/61y2VVWcGBL._AC_UL320_.jpg"),
description: baseDescription("Opti Man Multivitamin")
},

{
id:5,
title:"Centrum Women Multivitamin | 23 Nutrients",
price:486,
mrp:770,
discount:37,
coupon:5,
reviews:"5.4k",
bought:"10K+ bought",
delivery:"2 days",
category:"women",
stock:25,
image:"https://m.media-amazon.com/images/I/81YdO0mJpIL._AC_UL320_.jpg",
images: baseImages("https://m.media-amazon.com/images/I/81YdO0mJpIL._AC_UL320_.jpg"),
description: baseDescription("Centrum Women Multivitamin")
},

// 🔥 Remaining Products (6–25)

...Array.from({ length: 20 }, (_, i) => {
const id = i + 6;
return {
id,
title:`Daily Multivitamin Supplement ${id}`,
price:400 + id * 10,
mrp:700 + id * 15,
discount:Math.floor(Math.random() * 40),
coupon:Math.floor(Math.random() * 10),
reviews:`${Math.floor(Math.random() * 10)}k`,
bought:`${Math.floor(Math.random() * 5)}K+ bought`,
delivery:"2-4 days",
category: id % 2 === 0 ? "men" : "women",
stock:10 + id,
image:"https://m.media-amazon.com/images/I/71TPda7cwUL._AC_UL320_.jpg",
images: baseImages("https://m.media-amazon.com/images/I/71TPda7cwUL._AC_UL320_.jpg"),
description: baseDescription(`Daily Multivitamin Supplement ${id}`)
};
})

];

export default products;