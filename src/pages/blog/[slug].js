import fs from 'fs'
import matter from 'gray-matter'
import path from 'path'
import ReactMarkdown from 'react-markdown'
import BlogLayout from "@/components/blog-layout";
import {createElement, Fragment} from "react";
import styles from "@/styles/Blog.module.css";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import {Facebook, LinkedIn, Twitter} from "@mui/icons-material";
import * as React from "react";
import { useRouter } from 'next/router'
import Image from "next/image";
import useMediaQuery from '@mui/material/useMediaQuery';

const POSTS_PATH = path.join(process.cwd(), '/src/pages/blog/_posts')

// my source of inspiration for the TOC generator was written in TS here https://gist.github.com/sobelk/16fe68ff5520b2d5e2b6d406e329e0de
// Stewart said I may need to look into this to fix the rehydration error: https://nextjs.org/docs/advanced-features/dynamic-import
// const toc = [];
//
// function addToTOC (props) {
//     const {level, node, children} = props
//     const heading = props.children[0]
//     if (level && children && typeof heading === "string") {
//         // we want to add the "id" attribute to the <h> tag so that we can reference it in the TOC
//         const id = heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");
//         toc.push({
//             "level": level,
//             "id": id,
//             title: heading
//         })
//         // if we don't return anything, the headings will just disappear from the blog
//         return createElement(props.node.tagName, {id}, props.children);
//     } else {
//         return createElement(props.node.tagName, props, props.children);
//     }
// }






export default function PostPage({ content, matterData }) {
    const { asPath } = useRouter()
    const url = "https://www.relayhawk.com" + asPath
    const isDesktop = useMediaQuery('(min-width:600px)')

    const toc = [];

    function renderImage(props) {
        console.log('here')
        const { src, alt } = props;
        return (
            <Fragment>
                <Image src={src} alt={alt} width={0} height={0} layout="responsive"/>
            </Fragment>
        );
    }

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

    function TOC(){
        return (
            <Box className={styles.toc}>
                {toc.map(item => {
                    const link = "#" + item.id
                    if (item.level === 1) {
                        return <div className={styles.tocEntryLevelOne}>
                            <a href={link}>{item.title}</a>
                        </div>;
                    } else if (item.level === 2) {
                        return <div className={styles.tocEntryLevelTwo}>
                            <a href={link}>{item.title}</a>
                        </div>;
                    }
                    return null;
                })}
            </Box>
        )
    }

    function RenderMarkdown(props) {
        return(
            <ReactMarkdown
                children={props.content}
                components={{
                    h1: addToTOC,
                    h2: addToTOC,
                    img: renderImage
                }}
            />
        )
    }

    return (
        <Box>
            <BlogLayout matterData={matterData}>
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateAreas: isDesktop ? "toc body" : "body toc",
                        gridTemplateColumns: isDesktop ? "1fr 2fr" : "1fr",
                        paddingTop: '24px',
                        columnGap: '32px',
                    }}
                >
                    <Box sx={{}}>
                        <Box sx={{ display: 'flex', columnGap: '12px' }}>
                            <Link href={`https://twitter.com/share?url=${url}`}><Twitter /></Link>
                            <Link href={`https://www.linkedin.com/shareArticle?url=${url}`}><LinkedIn /></Link>
                            <Link href={`https://www.facebook.com/sharer/sharer.php?u=${url}`}><Facebook /></Link>
                        </Box>
                        <RenderMarkdown content={content} />
                    </Box>
                    {/* TOC MUST be run AFTER RenderMarkdown or else the TOC will be empty*/}
                    { isDesktop ?
                    <Box sx={{ order: -1 }}>
                        <TOC />
                    </Box> : <Box></Box> }
                </Box>
            </BlogLayout>
        </Box>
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