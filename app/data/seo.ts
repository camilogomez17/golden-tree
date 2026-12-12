import type {Metadata} from "next";
import {siteUrl} from "./site-url";
export const siteMetadata:Metadata={metadataBase:new URL(siteUrl)};
export function pageMetadata(path:string,title:string,description:string):Metadata{const copy={title,description};const url=siteUrl+path;return {...copy,alternates:{canonical:url},openGraph:{...copy,url,type:"website",siteName:"Golden Tree",locale:"es_US",images:[{url:"/golden_tree_4.jpeg",alt:"Golden Tree"}]},twitter:{...copy,card:"summary_large_image",images:["/golden_tree_4.jpeg"]}}}
