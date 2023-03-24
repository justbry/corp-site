import fs from 'fs'
import matter from 'gray-matter'
import path from 'path'
import ReactMarkdown from 'react-markdown'
import BlogLayout from "@/components/blog-layout";

const POSTS_PATH = path.join(process.cwd(), '/src/pages/blog/_posts')

export default function PostPage({ content, matterData }) {
    return (
        <BlogLayout matterData={matterData}>
                {/*<Typography>{frontMatter.title}</Typography>*/}
                <ReactMarkdown children={content}/>
        </BlogLayout>
    )
}

export const getStaticProps = async ({ params }) => {
    const postFilePath = path.join(POSTS_PATH, `${params.slug}.mdx`)
    const fileName = fs.readFileSync(postFilePath);
    const { data: matterData, content } = matter(fileName);
    return {
        props: {
            matterData,
            content,
        },
    };
}

export const getStaticPaths = async () => {
    const postFilePaths = fs
        .readdirSync(POSTS_PATH)
        // Only include md(x) files
        .filter((path) => /\.mdx?$/.test(path))
    const paths = postFilePaths
        // Remove file extensions for page paths
        .map((path) => path.replace(/\.mdx?$/, ''))
        // Map the path into the static paths object required by Next.js
        .map((slug) => ({ params: { slug } }))

    return {
        paths,
        fallback: false,
    }
}