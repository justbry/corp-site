import Head from 'next/head'
import Image from 'next/image'
import styles from '@/styles/Blog.module.css'
import Box from "@mui/material/Box";
import NavBar from "@/components/navbar";
import {TextField, Typography} from "@mui/material";
import Footer from "@/components/footer";
import BlogImage from "public/blog/why-would-a-hacker-target-my-business.png"
import {CancelOutlined, Facebook, LinkedIn, Twitter} from "@mui/icons-material";
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import * as React from 'react';
import { useExitIntent } from 'use-exit-intent'
import Link from "@mui/material/Link";


const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    maxWidth: 900,
    backgroundImage: `linear-gradient(180deg, #F5FAFF 0%, #FFFFFF 112.23%)`,
    boxShadow: 24,
    borderRadius: "10px",
};

function TOC() {
    return (
        <Box>
            <Box sx={{ position: 'sticky', top: 70, display: 'flex', flexDirection: 'column', rowGap: '16px', }} >
                <Typography><a className={styles.blogNav} href="@/components/blog#a-small-business-analogy">A small business analogy</a></Typography>
                <Typography><a className={styles.blogNav} href="@/components/blog#why-would-a-hacker-target-your-small-business">So, why would a cybercriminal or hacker potentially target your small business?</a></Typography>
                <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    rowGap: '16px',
                    paddingLeft: '24px'
                }}>
                    <Typography><a className={styles.blogNav} href="@/components/blog#havent-thought-about-cyber-security">You haven’t thought about cybersecurity, or take it seriously</a></Typography>
                    <Typography><a className={styles.blogNav} href="@/components/blog#victim-by-proxy">You’re a victim, by proxy</a></Typography>
                    <Typography><a className={styles.blogNav} href="@/components/blog#tunnel">Your small business is a tunnel into larger organizations</a></Typography>
                    <Typography><a className={styles.blogNav} href="@/components/blog#ransomware">Ransomware against your small business is more likely to succeed</a></Typography>
                    <Typography><a className={styles.blogNav} href="@/components/blog#customer-data">Your customer data is valuable in larger attacks</a></Typography>
                </Box>
                <Typography><a className={styles.blogNav} href="@/components/blog#how-do-i-secure-my-business">How do I secure my business?</a></Typography>
            </Box>
        </Box>
    )
}

function SubscribeSection(props) {
    // required props = unsubscribe
    const [subscribed, setSubscribed] = React.useState(false);

    function handleSubscribe() {
        setSubscribed(true)
        props.unsubscribe()
    }

    if (subscribed) {
        return (
            <Box><Typography sx={{ color: "#062247" }}>Thank you for subscribing!</Typography></Box>
        )
    } else {
        return (
            <Box
                component="form"
                onSubmit={handleSubscribe}
                sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    gap: '16px',
                    padding: '10px'
                }}>
                <TextField
                    sx={{
                        background: "#ffffff",
                        borderRadius: "10px",
                        width: "280px"
                    }}
                    InputLabelProps={{
                        style: { color: '#04122E' },
                    }}
                    label="Your email address"
                />
                <Button variant="contained"
                        type="submit"
                        sx={{
                            borderRadius: "10px",
                            background: '#0C5394'
                        }}


                >
                    Subscribe
                </Button>
            </Box>
        )
    }
}

//export default function Layout({ children }) {
// export default function BlogLayout({ children, frontMatter }) {
export default function BlogLayout({matterData, children}) {
    // exit intent detection handler
    const { registerHandler, unsubscribe } = useExitIntent()
    registerHandler({
        id: 'openModal',
        handler: () => handleOpen()
    })

    // exit intent modal
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    function handleClose() {
        setOpen(false);
        unsubscribe();
    }

    return (
        <>
            <Head>
                <title>Why would a hacker target my small business? | Relay Hawk</title>
                {/* todo */}
                <link rel="canonical" href="https://www.relayhawk.com/blog/why-would-a-hacker-target-my-business" />
                <link rel="stylesheet" href="https://use.typekit.net/zab2xie.css" />
                <meta name="title" property="og:title" content={matterData.title} />
                <meta name="description" property="og:description" content={matterData.description} />
                {/* todo */}
                <meta name="url" property="og:url" content="https://www.relayhawk.com/blog/why-would-a-hacker-target-my-business" />
                <meta name="image" property="og:image" content={matterData.imageURL} />
                <meta name="type" property="og:website" content="website" />

                {/* twitter information */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@relay_hawk" />
                <meta name="twitter:title" content={matterData.title} />
                <meta name="twitter:description" content={matterData.description} />
                <meta name="twitter:image" content={matterData.imageURL} />
            </Head>
            <Box sx={{
                display: 'grid',
                gridTemplateRows: '5rem auto auto auto 200px',
                alignItems: 'center'
            }} >
                <NavBar></NavBar>
                <Box sx={{
                    paddingTop: "16px",
                    paddingBottom: "32px",
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    maxWidth: '800px',
                    display: "flex",
                    flexDirection: 'column',
                }}>
                    <Typography variant="h1">{matterData.title}</Typography>
                    <Box sx={{ paddingTop: '32px', color: '#2B333B' }}>
                        <Typography>by <b>{matterData.author}</b></Typography>
                        <Typography>{matterData.publishDate}</Typography>
                    </Box>
                </Box>
                <Box sx={{
                    display: 'flex',
                }}>
                    <Box sx={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', marginLeft: 'auto', marginRight: 'auto', paddingBottom: '128px', }}>
                        <Box sx={{ maxWidth: 1200}} >
                            <Image src={BlogImage} alt="text" layout="responsive" />
                        </Box>
                        <Box className={styles.post}>
                            <Box sx={{ display: 'flex', columnGap: '12px' }}>
                                {/* todo: parameterize URLs */}
                                <Link href="https://twitter.com/share?url=https://www.relayhawk.com/blog/why-would-a-hacker-target-my-business"><Twitter></Twitter></Link>
                                <Link href="https://www.linkedin.com/shareArticle?url=https://www.relayhawk.com/blog/why-would-a-hacker-target-my-business"><LinkedIn></LinkedIn></Link>
                                <Link href="https://www.facebook.com/sharer/sharer.php?u=https://www.relayhawk.com/blog/why-would-a-hacker-target-my-business"><Facebook></Facebook></Link>
                            </Box>
                            { children }
                        </Box>
                        <Modal
                            open={open}
                            onClose={handleClose}
                            aria-labelledby="modal-modal-title"
                            aria-describedby="modal-modal-description"
                        >
                            <Box sx={style}>
                                <CancelOutlined sx={{
                                    width: 32,
                                    height: 32,
                                    position:"absolute",
                                    top:16,
                                    right:16,
                                    color: "#2B333B",
                                    '&:hover': {
                                        cursor: 'pointer',
                                        color: "#576775"
                                    }
                                }}
                                                onClick={handleClose}

                                />
                                <Box sx={{  display: "flex", flexDirection: 'column', justifyContent: 'center', alignItems: 'center', paddingLeft: '64px', paddingRight: '64px', paddingTop: '96px', paddingBottom: '96px', gap: '16px' }}>
                                    <Box sx={{ paddingBottom: "16px" }}>
                                        <Typography sx={{
                                            textAlign: "center",
                                            fontSize: 48,
                                            fontWeight: 700,
                                            backgroundColor: "primary",
                                            color: '#062247',
                                            backgroundSize: "100%",
                                            lineHeight: "48px",
                                            maxWidth: "500px"
                                        }} >
                                            Get cybersecurity tips in your inbox
                                        </Typography>
                                    </Box>
                                    {/* email subscription div */}
                                    <SubscribeSection unsubscribe={unsubscribe} />

                                    {/*<SubscribeSection {...props} />*/}
                                    <Typography sx={{ color: "#576775", fontSize: 18 }} >Your email is safe with us. We don't spam.</Typography>
                                </Box>
                            </Box>
                        </Modal>
                        {/*<Content*/}
                        {/*    open={open}*/}
                        {/*    unsubscribe={unsubscribe}*/}
                        {/*    handleClose={handleClose}*/}
                        {/*/>*/}

                    </Box>
                </Box>
                <Box>
                    <Box sx={{
                        height: "300px",
                    }}>
                        <Box sx={{
                            display: "flex",
                            flexDirection: "column",
                            marginLeft: 'auto',
                            marginRight: 'auto',
                            alignItems: 'center'
                        }}>
                            <Box sx={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                padding: "0px",
                                position: "absolute",
                                maxWidth: '900px',
                                // this media selector fixes some overhang on the subscribe section on mobile.
                                '@media (min-width: 1000px)': {
                                    width: "100%"
                                },
                                height: "300px",
                                background: "linear-gradient(90deg, #AAD3F8 -88.31%, #FCFCFD 52.17%, #F5FAFF 102.78%)",
                                boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)"
                            }} >
                                <Box sx={{
                                    width: "100%",
                                    height: "8px",
                                    background: "linear-gradient(90deg, #04122F 0%, #429DF0 100%)",
                                }}>
                                    <Box sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        padding: "0px",
                                        gap: "24px",
                                        height: "300px",
                                        paddingLeft:"16px",
                                        paddingRight: "16px",

                                    }}>
                                        <Typography sx={{ fontSize: "36px", fontWeight: 700, color: "#04122F", textAlign: "center", lineHeight: "26px" }}>Stay tuned for updates</Typography>
                                        <Typography sx={{ fontSize: "20px", color: "#062247", textAlign: "center", lineHeight: "26px" }}>Get the latest cybersecurity news and tips from our experts</Typography>
                                        <SubscribeSection unsubscribe={unsubscribe} />
                                    </Box>

                                </Box>
                            </Box>
                        </Box>
                        <Box sx={{
                            position: "relative",
                            top: "50%",
                            bottom: "0%",
                            height: "150px",
                            backgroundColor: '#F2F5F7',
                            zIndex: -1
                        }}></Box>

                    </Box>
                    <Box sx={{ backgroundColor: '#F2F5F7',  height: "150px", width:"100%"}}></Box>
                </Box>
                <Footer />
            </Box>
        </>
    )
}