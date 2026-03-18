import Head from 'next/head'
import Image from 'next/image'
import styles from '@/styles/Blog.module.css'
import Box from "@mui/material/Box";
import NavBar from "@/components/navbar";
import {TextField, Typography} from "@mui/material";
import Footer from "@/components/footer";
import {CancelOutlined, Facebook, LinkedIn, Twitter} from "@mui/icons-material";
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import * as React from 'react';
import { useExitIntent } from 'use-exit-intent'
import {useRouter} from "next/router";
import {useForm} from "react-hook-form";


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

function LetsTalk(props) {
    const [submitted, setSubmitted] = React.useState(false);
    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    function handleSubscribe() {
        setSubmitted(true)
        props.unsubscribe()
    }

    function onSubmit() {
        setSubmitted(true)
    }
    if (submitted) {
        return (
            <div className="text-rh-neutral-900 text-center">
                Thank you your subscribing to the newsletter! If you would like to schedule a meeting to chat with us, you can do so <a className=" text-rh-blue-500 underline" href="https://savvycal.com/justinmassey/chat-with-justin">here</a>.
            </div>
        )
    } else {
        return (
            <Box className=" flex flex-row justify-center items-start gap-2 w-[100%] box-border" component="form" onSubmit={handleSubmit(onSubmit)}>
                <div className="relative w-[300px]">
                    <label htmlFor="email"
                           className="absolute -top-2 left-2 inline-block bg-white px-1 text-xs font-medium text-rh-neutral-900">
                        E-mail
                    </label>
                    <input type="text" name="email" id="email"
                           className="block w-full rounded-md border-0 py-12px text-rh-neutral-900 h-48px
                           sm:text-sm
                           sm:leading-6 bg-white
                           shadow-sm
                           ring-1 ring-inset ring-rh-neutral-300 focus:ring-2 focus:ring-inset focus:ring-rh-blue-400
                           placeholder:text-rh-neutral-400"
                           placeholder="your.name@answeringservice.com"
                           {...register("email", {
                                   required: true,
                                   pattern: {
                                       value: /\S+@\S+\.\S+/,
                                       message: "This does not look like a valid email address."
                                   }
                               }
                           )}
                    />
                    {errors.email &&
                        <div className=" text-rh-red-200">
                            {errors.email.message}
                        </div>
                    }
                </div>
                <button type="submit"
                        className="rounded-md bg-rh-blue-500 px-16px py-12px
                        text-sm font-semibold text-white shadow-sm hover:bg-rh-blue-600
                        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                        focus-visible:outline-rh-blue-500
                        h-48px
                        ">
                    Subscribe
                </button>
            </Box>
        )
    }
}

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

    const { asPath, pathname }  = useRouter()

    return (
        <>
            <Head>
                <title>{matterData.title} | Relay Hawk</title>
                <link rel="canonical" href={`https://www.relayhawk.com${matterData.url}`} />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="stylesheet" href="https://use.typekit.net/zab2xie.css" />
                <meta name="title" property="og:title" content={matterData.title} />
                <meta name="description" property="og:description" content={matterData.description} />
                <meta name="url" property="og:url" content={`https://www.relayhawk.com${matterData.url}`} />
                <meta name="image" property="og:image" content={`https://www.relayhawk.com/blog/${matterData.image}`} />
                <meta name="type" property="og:website" content="website" />

                {/* twitter information */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@relay_hawk" />
                <meta name="twitter:title" content={matterData.title} />
                <meta name="twitter:description" content={matterData.description} />
                <meta name="twitter:image" content={`https://www.relayhawk.com/blog/${matterData.image}`} />
            </Head>
            <div className="w-full">
            {/*<Box sx={{*/}
            {/*    display: 'grid',*/}
            {/*    gridTemplateRows: '5rem auto auto 200px',*/}
            {/*    alignItems: 'center'*/}
            {/*}} >*/}
                <NavBar></NavBar>
                <div className=" px-8px">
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
                        <Box className={styles.authorMeta} sx={{ paddingTop: '32px', color: '#2B333B' }}>
                            <Typography>by <b>{matterData.author}</b></Typography>
                            <Typography>{matterData.publishDate}</Typography>
                        </Box>
                    </Box>
                    <Box sx={{
                        display: 'flex',
                    }}>
                        <div className="max-w-[800px] flex flex-col mx-auto pb-32">
                        {/*<Box sx={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', marginLeft: 'auto', marginRight: 'auto', paddingBottom: '128px', }}>*/}
                            <div className="max-w-[800px]">
                                <Image src={`/blog/${matterData.image}`} alt="text" layout="responsive" width={0} height={0}/>
                            </div>
                            <Box className={styles.post}>
                                { children }
                            </Box>
                            <Modal
                                open={open}
                                onClose={handleClose}
                                aria-labelledby="modal-modal-title"
                                aria-describedby="modal-modal-description"
                            >
                                <Box className={styles.exitModal} sx={style}>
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
                                        <LetsTalk unsubscribe={unsubscribe} />

                                        {/*<SubscribeSection {...props} />*/}
                                        <Typography sx={{ color: "#576775", fontSize: 18 }} >Your email is safe with us. We don't spam.</Typography>
                                    </Box>
                                </Box>
                            </Modal>
                        {/*</Box>*/}
                        </div>
                    </Box>
                </div>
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
                            <Box className={styles.stayInformedBg} sx={{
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
                                        <Typography sx={{ fontSize: "36px", fontWeight: 700, color: "#04122F", textAlign: "center", lineHeight: "26px" }}>Stay informed</Typography>
                                        <Typography sx={{ fontSize: "20px", color: "#062247", textAlign: "center", lineHeight: "32px" }}>
                                            Get expert tips on building, optimizing, and securing<br />
                                            AI-powered voice and messaging systems.
                                        </Typography>
                                        <LetsTalk unsubscribe={unsubscribe} />
                                    </Box>

                                </Box>
                            </Box>
                        </Box>
                        <Box className={styles.stayInformedFooter} sx={{
                            position: "relative",
                            top: "50%",
                            bottom: "0%",
                            height: "150px",
                            backgroundColor: '#F2F5F7',
                            zIndex: -1
                        }}></Box>

                    </Box>
                    <Box className={styles.stayInformedFooter} sx={{ backgroundColor: '#F2F5F7',  height: "150px", width:"100%"}}></Box>
                </Box>
                <Footer />
            </div>
        </>
    )
}