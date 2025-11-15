const generateLinkPreview = async(url)=>{
    try{
        const res = await fetch(url);
        const text = await res.text();
        const doc = new DOMParser().parseFromString(text , 'text/html');

        const title = doc.querySelector('title')?.innerText || url ;
        const desc = doc.querySelector('meta[name="description"]')?.content || '' ;
        const image = doc.querySelector('meta[property="og:image"]')?.content || '';

        return
        {
            url , title , desc , image
        };

    }catch(error){
        return null;
    }

}

export default generateLinkPreview;