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
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import * as React from "react";
import { useRouter } from 'next/router'
import Image from "next/image";
import useMediaQuery from '@mui/material/useMediaQuery';
import { Transition } from '@headlessui/react'
import { useSnackbar } from 'notistack';

const POSTS_PATH = path.join(process.cwd(), '/src/pages/blog/_posts')

// Add default lead magnet config
const DEFAULT_LEAD_MAGNET = {
    text: "Want to secure your company? Book a meeting with us.",
    buttonText: "Book Now",
    link: "https://savvycal.com/justinmassey/chat-with-justin"
};

function LeadMagnet({ config = DEFAULT_LEAD_MAGNET }) {
    return (
        <div className="flex flex-col items-center justify-center content-center py-24px px-12px gap-16px grow bg-rh-blue-500 rounded-md">
            <div className="flex align-center grow text-center text-white text-md leading-7">
                {config.text}
            </div>
            <a href={config.link}>
                <div className="bg-white w-full inline-flex items-center justify-center text-center text-rh-blue-800 rounded-md w-40 h-10 hover:bg-rh-neutral-200 py-16px px-8px">
                    {config.buttonText}
                </div>
            </a>
        </div>
    );
}

export default function PostPage({ content, matterData }) {
    const { asPath } = useRouter()
    const url = "https://www.relayhawk.com" + asPath
    // the md breakpoint is 768px so we use that here
    const isDesktop = useMediaQuery('(min-width:768px)')

    // my source of inspiration for the TOC generator was written in TS here https://gist.github.com/sobelk/16fe68ff5520b2d5e2b6d406e329e0de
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
            <div className=" flex flex-col sticky top-[70px] gap-32px">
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
                <LeadMagnet config={matterData.leadMagnet} />
            </div>
        )
    }

    function RenderMarkdown(props) {
        const { enqueueSnackbar } = useSnackbar();
        
        return(
            <div className="render-markdown-div prose prose-xl lg:prose-base dark:prose-invert pt-8px">
                <ReactMarkdown
                    children={props.content}
                    components={{
                        h1: addToTOC,
                        h2: addToTOC,
                        img: renderImage,
                        // Fix the nested pre issue and add autowrap support
                        code: ({ node, inline, className, children, ...props }) => {
                            // Check if this has the autowrap class
                            const shouldWrap = className?.includes('autowrap');
                            
                            if (!inline) {
                                // For code blocks - directly return the pre+code combination
                                // without allowing ReactMarkdown to wrap it in another pre
                                return (
                                    <div className="relative">
                                        <pre className={shouldWrap ? 'whitespace-pre-wrap' : undefined}>
                                            <code className={className} {...props}>{children}</code>
                                        </pre>
                                        <button 
                                            className="absolute top-2 right-2 p-1 bg-gray-700 rounded-md text-white opacity-70 hover:opacity-100 transition-opacity"
                                            onClick={() => {
                                                navigator.clipboard.writeText(children);
                                                enqueueSnackbar('Code copied to clipboard!', { 
                                                    variant: 'success',
                                                });
                                            }}
                                            title="Copy to clipboard"
                                        >
                                            <ContentCopyIcon fontSize="small" />
                                        </button>
                                    </div>
                                );
                            }
                            
                            // For inline code
                            return <code className={className} {...props}>{children}</code>;
                        },
                        // Override the pre component to prevent nesting
                        pre: ({ children }) => {
                            // Just return the children directly, since our code component
                            // already handles the pre element
                            return <>{children}</>;
                        }
                    }}
                />
            </div>
        )
    }

    return (
        <Box>
            <BlogLayout matterData={matterData}>
                <div className="blog-columns grid grid-cols-1 md:grid-cols-3 gap-32px pt-24px">
                    {/* for some reason we have to set a max width because long code blocks will cause the div to expand*/}
                    <div className="blog-content-column col-span-2 flex flex-col " data-pagefind-body>
                        <div className="social-links flex gap-[12px]">
                            <Link href={`https://twitter.com/share?url=${url}`}><Twitter /></Link>
                            <Link href={`https://www.linkedin.com/shareArticle?url=${url}`}><LinkedIn /></Link>
                            <Link href={`https://www.facebook.com/sharer/sharer.php?u=${url}`}><Facebook /></Link>
                        </div>
                        <RenderMarkdown content={content} />
                    </div>
                    {/* TOC MUST be run AFTER RenderMarkdown or else the TOC will be empty*/}
                    <Transition.Root show={isDesktop} as={Fragment}>
                        <div className="blog-toc-column flex-shrink-0 -order-1">
                            <TOC />
                        </div>
                    </Transition.Root>
                </div>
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