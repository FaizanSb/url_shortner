import clientPromise from "../lib/mongodb";
import { redirect } from "next/navigation";

export default async function Page({ params }) {
  const { shortUrl } = await params; 

  const client = await clientPromise;
  const db = client.db("TinyLink");
  const links = db.collection("links");

  const doc = await links.findOne({ shortUrl });

  if (doc) {
    redirect(doc.url);
  }

  redirect("/");
}
