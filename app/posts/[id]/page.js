import  {getAllPostIds, getPostData } from "../../../lib/post.js";
import utilStyles from "../../styles/utils.module.css";

export async function generateStaticParams() {
    return getAllPostIds();
}
export default async function PostDetail({ params }) {
    const postData = await getPostData(params.id);

    return (
        <div>
            <article>
                <h1 className={utilStyles.headingXl}>{postData.title}</h1>
                <div className={utilStyles.lightText}>{postData.date}</div>
                <div dangerouslySetInnerHTML={{__html: postData.blogContentHtml}} />
            </article>
        </div>
    );
}

