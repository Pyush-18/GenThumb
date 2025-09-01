import { generateImage } from "@/utils/generateImage.js"


export async function POST(req) {
    const formData =  await req.formData()
    const image = formData.get('image')
    const query = formData.get('query')
    const aspectRatio = formData.get('aspectRatio')
    try {
        console.log('image', image)
        if(!query || query.trim() === ''){
            return Response.json({error: 'query is required', success: false}, {status: 400})
        }
        const imageUrl = await generateImage(query, image, aspectRatio)
        console.log(imageUrl)
        return Response.json({results: imageUrl, success: true}, {status: 200})
    } catch (error) {
        console.log(error)
        return Response.json({error: 'error while generating image', success: false},{status: 500})
    }
}