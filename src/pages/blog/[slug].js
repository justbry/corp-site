import fs from 'fs'
import matter from 'gray-matter'
import path from 'path'
import ReactMarkdown from 'react-markdown'
import BlogLayout from "@/components/blog-layout";
import {createElement} from "react";
import styles from "@/styles/Blog.module.css";

const POSTS_PATH = path.join(process.cwd(), '/src/pages/blog/_posts')

// my source of inspiration for the TOC generator was written in TS here https://gist.github.com/sobelk/16fe68ff5520b2d5e2b6d406e329e0de
const toc = [];

function addToTOC (props) {
    const {level, node, children} = props
    const heading = props.children[0]
    if (level && children && typeof heading === "string") {
        // we want to add the "id" attribute to the <h> tag so that we can reference it in the TOC
        const id = heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        toc.push({
            "level": level,
            "id": id,
            title: heading
        })
        // if we don't return anything, the headings will just disappear from the blog
        return createElement(props.node.tagName, {id}, props.children);
    } else {
        return createElement(props.node.tagName, props, props.children);
    }
}

function RenderMarkdown(props) {
    return(
        <ReactMarkdown
            children={props.content}
            components={{
                h1: addToTOC,
                h2: addToTOC
            }}
        />
    )
}

function TOC(){
    return (
        <ul className={styles.toc}>
            {toc.map(item => {
                const link = "#" + item.id
                if (item.level === 1) {
                    return <li className={styles.tocEntryLevelOne}>
                        <a href={link}>{item.title}</a>
                    </li>;
                } else if (item.level === 2) {
                    return <li className={styles.tocEntryLevelTwo}>
                        <a href={link}>{item.title}</a>
                    </li>;
                }
                return null;
            })}
        </ul>
    )
}

export default function PostPage({ content, matterData }) {
    return (
        <>
            <BlogLayout matterData={matterData}>
                <RenderMarkdown content={content} />
                {/* TOC MUST be run AFTER RenderMarkdown or else the TOC will be empty*/}
                <TOC />
            </BlogLayout>
        </>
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