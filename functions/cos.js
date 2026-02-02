export async function onRequest(context) {
    const headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Referer": "https://www.miyoushe.com/",
        "x-rpc-client_type": "4"
    };

    const apiUrl = "https://bbs-api.mihoyo.com/post/wapi/getForumPostList?forum_id=47&is_good=true&is_hot=true&page_size=50&sort_type=2";

    try {
        const response = await fetch(apiUrl, { headers });
        const data = await response.json();
        const posts = data?.data?.list || [];

        // 过滤有图的帖子
        const imagePosts = posts.filter(p => p.post.images && p.post.images.length > 0);

        if (imagePosts.length === 0) {
            return new Response("No Image Found", { status: 404 });
        }

        // 随机抽取
        const randomPost = imagePosts[Math.floor(Math.random() * imagePosts.length)];
        const randomImg = randomPost.post.images[Math.floor(Math.random() * randomPost.post.images.length)];
        const hdUrl = randomImg.split('?')[0]; // 拿原图

        // 返回 302 重定向
        return Response.redirect(hdUrl, 302);

    } catch (e) {
        return new Response("Error: " + e.message, { status: 500 });
    }
}