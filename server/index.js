import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Stripe from "stripe";
dotenv.config();
const app=express();
app.use(cors());
app.use(express.json());
const port=process.env.PORT||4242;
const catalog={
  1:{name:"iPhone 16 Pro",price:1229,image:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=900&auto=format&fit=crop&q=85"},
  2:{name:"Galaxy S25 Ultra",price:1399,image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=900&auto=format&fit=crop&q=85"},
  3:{name:"Pixel 9 Pro",price:999,image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=900&auto=format&fit=crop&q=85"},
  4:{name:"Xiaomi 14T Pro",price:749,image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&auto=format&fit=crop&q=85"},
  5:{name:"Oppo Find X8 Pro",price:1099,image:"https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900&auto=format&fit=crop&q=85"},
  6:{name:"Honor Magic7 Pro",price:1199,image:"https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=900&auto=format&fit=crop&q=85"},
  7:{name:"iPhone 15 reconditionné",price:599,image:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=900&auto=format&fit=crop&q=85"},
  8:{name:"Galaxy S24 reconditionné",price:549,image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=900&auto=format&fit=crop&q=85"}
};
app.get("/api/health",(_,res)=>res.json({ok:true,store:"NEXORA"}));
app.post("/api/create-checkout-session",async(req,res)=>{
  try{
    if(!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_SECRET_KEY.startsWith("sk_")) return res.status(503).json({error:"Ajoutez votre clé secrète Stripe dans .env pour activer le paiement."});
    const stripe=new Stripe(process.env.STRIPE_SECRET_KEY);
    const requested=req.body.items||[];
    const items=requested.map(x=>({product:catalog[Number(x.id)],quantity:Math.min(Math.max(Number(x.quantity)||1,1),10)})).filter(x=>x.product);
    if(!items.length) return res.status(400).json({error:"Votre panier est vide ou invalide."});
    const session=await stripe.checkout.sessions.create({
      mode:"payment",
      line_items:items.map(x=>({quantity:x.quantity,price_data:{currency:"eur",unit_amount:x.product.price*100,product_data:{name:x.product.name,images:[x.product.image]}}})),
      billing_address_collection:"required",
      shipping_address_collection:{allowed_countries:["FR","BE","LU","DE","ES","IT","NL","PT"]},
      success_url:`${process.env.APP_URL||"http://localhost:5173"}/?payment=success`,
      cancel_url:`${process.env.APP_URL||"http://localhost:5173"}/?payment=cancelled`
    });
    res.json({url:session.url});
  }catch(e){res.status(500).json({error:e.message||"Impossible de créer la session de paiement."});}
});
app.listen(port,()=>console.log(`NEXORA API listening on ${port}`));