import clientPromise from "../../lib/mongodb";


export async function POST(request) {
  const body = await request.json();
  const client = await clientPromise
  const db = client.db('TinyLink');
  const links = db.collection('links');

  const doc = await links.findOne({ shortUrl: body.shortUrl });
  if (doc) {
      return Response.json({ success: false, Error: true, message: 'Custom URL already in use' });
  }
  
 const result = await links.insertOne({
      url: body.url,
      shortUrl: body.shortUrl,
  })

  

  return Response.json({success:true, Error: false, message: 'URL Generated Successfully' });
}