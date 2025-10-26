import path from "path";
import fs from "fs";
import matter from "gray-matter";
import {remark} from "remark";
import html from "remark-html";


const postsDirectory = path.join(process.cwd(), "posts");

//mdファイルを取り出す
export function getPostsData() {
    const fileNames = fs.readdirSync(postsDirectory);
    const allPostsData = fileNames.map((fileName) => {
        const id = fileName.replace(/\.md$/, "");
        const fullPath = path.join(postsDirectory, fileName);
        //ファイルの中身を文字列として取得する
        const fileContents = fs.readFileSync(fullPath, "utf8");
        const matterResult = matter(fileContents);

        return {
            id,
            ...matterResult.data,
        }
    })
    return  allPostsData;
}

export function getAllPostIds() {
    const fileNames = fs.readdirSync(postsDirectory);
    return fileNames.map((fileName) => {
        return {
            id: fileName.replace(/\.md$/, ""),  // ← params ラッパーを削除
        }
    })
}

export async function getPostData(id) {
    const fullPath = path.join(postsDirectory, `${id}.md`);   
    const fileContent = fs.readFileSync(fullPath,"utf8" );
    const matterResult = matter(fileContent);
    const blogContent = await remark()
    .use(html)
    .process(matterResult.content);

    const blogContentHtml = blogContent.toString();
    return {
        id,
        blogContentHtml,
        ...matterResult.data,
    }
}