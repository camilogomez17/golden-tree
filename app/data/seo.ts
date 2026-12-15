import type {Metadata} from "next";
import {siteUrl} from "./site-url";
const name="Golden Tree Jewelry",socialImage="/golden_tree_4.jpeg",locale="es_US";
export const siteMetadata:Metadata={metadataBase:new URL(siteUrl)};
export function pageMetadata(path:string,title:string,description:string):Metadata{
  const copy={title,description};
  const url=siteUrl+"/"+path.replace(/^\/+|\/+$/g,"");
  return {...copy,alternates:{canonical:url},openGraph:{...copy,url,type:"website",siteName:name,locale,images:[{url:socialImage,alt:name}]},twitter:{...copy,card:"summary_large_image",images:[socialImage]}};
}
