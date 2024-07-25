import fs from 'fs'
import matter from 'gray-matter'
import path from 'path'
import ReactMarkdown from 'react-markdown'
import LegalLayout from "@/components/legal-layout";
import {createElement, Fragment} from "react";
import styles from "@/styles/Blog.module.css";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import {Facebook, LinkedIn, Twitter} from "@mui/icons-material";
import * as React from "react";
import { useRouter } from 'next/router'
import Image from "next/image";
import useMediaQuery from '@mui/material/useMediaQuery';

const POSTS_PATH = path.join(process.cwd(), '/src/pages/careers/_documents')

export default function PostPage({ content, matterData }) {
    const { asPath } = useRouter()
    const url = "https://www.relayhawk.com" + asPath
    const isDesktop = useMediaQuery('(min-width:600px)')

    // my source of inspiration for the TOC generator was written in TS here https://gist.github.com/sobelk/16fe68ff5520b2d5e2b6d406e329e0de
    const toc = [];

    function addToTOC(props) {
        const { level, node, children } = props;
        const heading = props.children[0];

        if (level && children && typeof heading === "string") {
            const id = heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");
            toc.push({
                level: level,
                id: id,
                title: heading,
            });

            if (level === 1) {
                // Apply custom styles to h1 elements
                return (
                    <h1 id={id} style={{ fontSize: '20px' }}>
                        {heading}
                    </h1>
                );
            } else {
                return createElement(props.node.tagName, { id }, props.children);
            }
        } else {
            return createElement(props.node.tagName, props, props.children);
        }
    }

    function TOC(){
        return (
            <div className=" flex flex-col sticky top-[70px] gap-32px">
                <div className="list-none m-0 p-0 text-base text-gray-700 flex flex-col gap-4 leading-6">
                    {toc.map(item => {
                        const link = "#" + item.id;
                        if (item.level === 1) {
                            return (
                                <div className="ml-0">
                                    <a href={link} className="text-rh-neutral-900 hover:bg-rh-blue-100 ">
                                        {item.title}
                                    </a>
                                </div>
                            );
                        } else if (item.level === 2) {
                            return (
                                <div className="ml-4">
                                    <a href={link} className="text-blue-600 hover:bg-blue-100">
                                        {item.title}
                                    </a>
                                </div>
                            );
                        }
                        return null;
                    })}
                </div>
            </div>
        )
    }

    function RenderMarkdown(props) {
        return(
            <div className="prose prose-xl lg:prose-base font-sans text-base text-gray-700 leading-8 relative">
                <div className="relative">
                    <ReactMarkdown
                        children={props.content}
                        components={{
                            h1: addToTOC,
                            h2: addToTOC,
                        }}
                    />
                </div>
            </div>
        )
    }

    return (
        <div>
            <LegalLayout matterData={matterData}>
                <Box
                    sx={{
                        display: 'grid',
                        // gridTemplateAreas: isDesktop ? "toc body" : "body toc",
                        // gridTemplateColumns: isDesktop ? "1fr 2fr" : "1fr",
                        paddingTop: '24px',
                        columnGap: '32px',
                    }}
                >
                    {/*<div className="post font-sans text-base text-gray-700 leading-8">*/}
                        <RenderMarkdown content={content} />
                    {/*</div>*/}
                    {/* TOC MUST be run AFTER RenderMarkdown or else the TOC will be empty*/}
                    {/*{ isDesktop ?*/}
                    {/*<Box sx={{ order: -1 }}>*/}
                    {/*    /!*<TOC />*!/*/}
                    {/*</Box> : <Box></Box> }*/}
                </Box>
            </LegalLayout>
        </div>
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
        // log the slug path for debugging purposes

    return {
        paths,
        fallback: false,
    }
}