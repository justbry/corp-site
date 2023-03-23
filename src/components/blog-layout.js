import Head from 'next/head'
import Image from 'next/image'
import styles from '@/styles/Blog.module.css'
import Box from "@mui/material/Box";
import NavBar from "@/components/navbar";
import {TextField, Typography} from "@mui/material";
import Footer from "@/components/footer";
import BlogImage from "public/blog/why-would-a-hacker-target-my-business.png"
import {CancelOutlined, Facebook, LinkedIn, Twitter} from "@mui/icons-material";
import Link from "@mui/material/Link";
import useMediaQuery from '@mui/material/useMediaQuery';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import * as React from 'react';
import { useExitIntent } from 'use-exit-intent'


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

// function Post(props) {
//
//     return (
//         <Box className={styles.post}>
//             <Box sx={{ display: 'flex', columnGap: '12px' }}>
//                 <Link href="https://twitter.com/share?url=https://www.relayhawk.com/blog/why-would-a-hacker-target-my-business"><Twitter></Twitter></Link>
//                 <Link href="https://www.linkedin.com/shareArticle?url=https://www.relayhawk.com/blog/why-would-a-hacker-target-my-business"><LinkedIn></LinkedIn></Link>
//                 <Link href="https://www.facebook.com/sharer/sharer.php?u=https://www.relayhawk.com/blog/why-would-a-hacker-target-my-business"><Facebook></Facebook></Link>
//             </Box>
//             <a className={styles.anchor} id="a-small-business-analogy"/>
//             <h2>A small business analogy</h2>
//             <p className={styles.blogParagraph}>Imagine you’re running a small plumbing business. You’ve spent most of your savings to start, and a lot of time building a loyal customer base. Your storefront is small, containing only a few low-cost plumbing items and the equipment you need to do your job. You receive low foot traffic and know that the neighborhood has a minimal amount of crime, so you decide not to install any security cameras in the store. You never really think about the security of your business, until one day you return to find your business ransacked and burglarized.</p>
//             <p className={styles.blogParagraph}>With every window broken and all of your merchandise and equipment stolen, you remember that you purchased the weakest property insurance policy, and also skipped on business income insurance. You are now out of operation until you can assess the risk, and are financially reliable for most, if not all, of the damage. As a small business owner, you’re already struggling to make ends meet, and this could mean the end of your business.</p>
//             <p className={styles.blogParagraph}>Next door to your business is a small jewelry store. The sparkling gems in the window garner a lot of attention from people on the street. The store is a magnet for the wealthy and famous. The price of one ring in the window is worth the price of all of the merchandise in your store. There are security guards at every door, multiple security cameras inside and outside of the store, and appointment-only viewing for certain items. The place looks like a fortress next to your very small, and now damaged, storefront.</p>
//             <p className={styles.blogParagraph}>With expensive, valuable items right next door, it may seem foolish for a thief to target your small business. What would a thief want with a few plungers and valves? While there are many reasons why a thief may want to steal your items, such as economic hardship, thrill, or addiction, there is always a larger reason why you were their target in the first place.</p>
//             <p className={styles.blogParagraph}>Every day the news highlights another cybercrime against larger organizations, like <a className={styles.blogContent} href="@/components/blog">the recent 2FA breach that affected password manager LastPass</a>, <a className={styles.blogContent} href="@/components/blog">Doordash's customer contact details exposure</a>, or <a className={styles.blogContent} href="https://www.cnbc.com/2022/08/05/crypto-startup-nomad-offers-10percent-bounty-after-190-million-hack.html">the $190 million loss for crypto startup Nomad</a>. These attacks typically affect millions of users, so they’re top of the news cycle and known. However, each year <a className={styles.blogContent} href="https://www.cnbc.com/2021/08/10/main-street-overconfidence-small-businesses-dont-worry-about-hacking.html">43% of data breaches happen to small businesses</a>. Some firms see an incident response rate of up to 85% for small- and medium-sized businesses each year. These numbers don’t include the copious and dramatically rising amount of malware and ransomware attacks against small business owners, or the dozens of other ways cybercriminals and hackers manipulate owners to gain wealth, power, and attention.</p>
//             <a className={styles.anchor} id="why-would-a-hacker-target-your-small-business"/>
//             <h2>So, why would a cybercriminal or hacker potentially target your small business?</h2>
//             <ol>
//                 <a className={styles.anchor} id="havent-thought-about-cyber-security"/>
//                 <li><strong>You haven’t thought about cybersecurity, or take it seriously </strong><br /><a className={styles.blogContent} href="https://www.cnbc.com/2022/05/21/americas-small-businesses-arent-ready-for-a-cyberattack.html">Only 5% of business owners feel that cybersecurity is the biggest risk</a> to their business. With such a small portion of businesses taking cybersecurity seriously, it only makes sense why thieves have started to stake out smaller operations in exchange for the larger. “The large businesses continue to invest in their cybersecurity and enhance their cybersecurity posture,” said FBI Supervisory Special Agent Michael Sohn. “So what the cybercriminals are doing is they’re pivoting, <a className={styles.blogContent} href="https://www.cnbc.com/2022/12/16/fbi-7-billion-lost-in-criminal-hacks-most-victims-small-businesses.html" rel="noopener">they’re evolving and targeting the soft targets, which are the small and medium businesses.</a>”<br /><br /><a className={styles.blogContent} href="https://www.verizon.com/business/resources/reports/dbir/2022-dbir-infographic.pdf">4 out of 5 cybersecurity breaches are attributed to organized crime</a> Highly skilled, trained cybercriminals are always coming up with new ways to exploit small businesses as they aren’t thinking about the threat they’re facing. All day, every day, these criminals operate in social groups to educate and grow their profession. Cybercriminals are some of the savviest people in the world, from former or current government employees to self-trained professionals. By employing <a className={styles.blogContent} href="@/components/blog">psychological techniques</a>, they gain a maximum benefit from the smallest risk possible. Knowing, understanding, and taking steps to fortify your environment against cybercrime is the first step toward eliminating the threat all together. The more educated and prepared you are, the less chance they will target your organization from the start.<br /><br /></li>
//                 <a className={styles.anchor} id="victim-by-proxy"/>
//                 <li><strong>You’re a victim, by proxy<br /></strong>Larger companies know that hackers will always target their business by proxy of notoriety. Being in the spotlight naturally catches the attention of bad actors, so many of these organizations employ security engineers, spend millions of dollars each year boosting their security posture, and offer <a className={styles.blogContent} href="https://en.wikipedia.org/wiki/Bug_bounty_program">bug bounty programs</a> to minimize the chance of incidents and abuse. Hackers and cybercriminals have shifted to easier targets, like small-to-medium sized businesses, in an attempt to maximize the potential of smaller gains, or find easier pathways into the bigger players.<br /><br /></li>
//                 <a className={styles.anchor} id="tunnel"/>
//                 <li ><strong>Your small business is a tunnel into larger organizations</strong><br />As mentioned above, hackers know your small business is a potential stepping stone into larger organizations, and vice versa. Many small businesses rely on third-party software when they cannot afford to employ teams of highly skilled engineers to create custom software. Without complete control over your engineering environment, it is possible that the third-party software you employ contains vulnerabilities. Likewise, hackers can exploit vulnerabilities in your codebase to backdoor into third-party software. The more points of entry combined with a lack of control over an environment, the easier it is for a hacker or cybercriminal to gain entry and <a className={styles.blogContent} href="https://www.businessinsider.com/solarwinds-hack-explained-government-agencies-cyber-security-2020-12?r=MX&amp;IR=T">pass through unnoticed</a>.<br /><br /></li>
//                 <a className={styles.anchor} id="ransomware"/>
//                 <li ><strong>Ransomware against your small business is more likely to succeed<br /></strong><a className={styles.blogContent} href="https://www.verizon.com/business/resources/reports/dbir/2022-dbir-infographic.pdf">Ransomware attacks increased by 13% in 2022</a>, the largest jump from year to year in the last five years. Organized cybercriminals are becoming more skilled at siphoning data and money from small businesses through ransomware attacks because they know that small businesses don’t have the time, money, or resources to educate their employees on security. If your small business is attacked, you are more likely to pay the ransom than a large organization who has access to legal and financial recovery options, and cybercriminals are very aware of this.<br /><br /></li>
//                 <a className={styles.anchor} id="customer-data"/>
//                 <li><strong>Your customer data is valuable in larger attacks<br /></strong><a className={styles.blogContent} href="https://blogs.blackberry.com/en/2022/08/h0lygh0st-ransomware">State-sponsored cybercrime</a> involving small businesses is becoming increasingly more common and easier to execute thanks to cryptocurrency. Threatening to publish customer or financial data in return for money is a very common tactic that cybercriminals use. They may do this in a grouped attack against many organizations and institutions at once, making you a target by proxy.</li>
//             </ol>
//             <p className={styles.blogParagraph}>Something as simple as vendor tooling, which helps power your small business, may be your ripest area for security failure. Antiquated technologies may be creating more good than harm. A quick move to full-time remote may have rushed infrastructure review by your IT and security team. An IT vendor may not have taken into account what threats are widely targeting your industry or even think about the threats you may face, at all.</p>
//             <p className={styles.blogParagraph}>Whatever the reason, now is the time to fortify against these attacks. Cyber threats are more prominent than ever for small businesses, with over <a className={styles.blogContent} href="https://www.intel.com/content/www/us/en/business/enterprise-computers/resources/forbes-intel-smb-cybersecurity-report.html">50% of IT decision makers seeing a rise in attacks since the start of the pandemic</a>. That threat will only continue to grow as many businesses shift into remote-first and hybrid work environments with a lack of understanding for tooling, infrastructure, and employee interaction within that environment.</p>
//             <p className={styles.blogParagraph}>While some larger organizations face <a className={styles.blogContent} href="@/components/blog">settlements that may last years after an attack</a>, <a className={styles.blogContent} href="https://www.nytimes.com/2021/07/02/technology/cyberattack-businesses-ransom.html">others have had to shut down permanently</a>, the outcome of a cyber attack is far more likely to be catastrophic if you’re a small business owner. Statistically, <a className={styles.blogContent} href="@/components/blog">over 60% of small businesses shutter within 6 months of a cyber attack</a>. While it may never happen to you, the risk far outpaces the benefit of cutting temporary corners. Now is the time to find solutions, before an attack occurs.</p>
//             <a className={styles.anchor} id="how-do-i-secure-my-business"/>
//             <h2>How do I secure my business?</h2>
//             <p className={styles.blogParagraph}>While there are many ways to secure your environment on your own, as a small business, you may not have the time, money, and resources to do this. If you need an extra hand, use Relay Hawk to assess your security controls and threats before they even occur.</p>
//             <p className={styles.blogParagraph}>Relay Hawk is a tool that helps secure your business without the need to employ a full-time security expert. Identify misconfigurations early, such as remote desktop servers, backend servers, and databases that should not be exposed to the internet. With always-changing laws, rules, and regulations, Relay Hawk helps you stay on top of compliance requirements like PCI and HIPAA. Secure your internal infrastructure and applications, implement security controls, and more.</p>
//             <Modal
//                 open={props.open}
//                 onClose={props.handleClose}
//                 aria-labelledby="modal-modal-title"
//                 aria-describedby="modal-modal-description"
//             >
//                 <Box sx={style}>
//                     <CancelOutlined sx={{
//                         width: 32,
//                         height: 32,
//                         position:"absolute",
//                         top:16,
//                         right:16,
//                         color: "#2B333B",
//                         '&:hover': {
//                             cursor: 'pointer',
//                             color: "#576775"
//                         }
//                     }}
//                                     onClick={props.handleClose}
//
//                     />
//                     <Box sx={{  display: "flex", flexDirection: 'column', justifyContent: 'center', alignItems: 'center', paddingLeft: '64px', paddingRight: '64px', paddingTop: '96px', paddingBottom: '96px', gap: '16px' }}>
//                         <Box sx={{ paddingBottom: "16px" }}>
//                             <Typography sx={{
//                                 textAlign: "center",
//                                 fontSize: 48,
//                                 fontWeight: 700,
//                                 backgroundColor: "primary",
//                                 color: '#062247',
//                                 backgroundSize: "100%",
//                                 lineHeight: "48px",
//                                 maxWidth: "500px"
//                             }} >
//                                 Get cybersecurity tips in your inbox
//                             </Typography>
//                         </Box>
//                         {/* email subscription div */}
//                         <SubscribeSection {...props} />
//                         <Typography sx={{ color: "#576775", fontSize: 18 }} >Your email is safe with us. We don't spam.</Typography>
//                     </Box>
//                 </Box>
//             </Modal>
//         </Box>
//     )
// }

// function Content(props) {
//     const twoColumns = useMediaQuery('(min-width:600px)');
//     if (twoColumns) {
//         return (
//             <Box
//                 className={styles.blogContent}
//                 sx={{
//                     display: 'grid',
//                     gridTemplateAreas: "toc body",
//                     gridTemplateColumns: "1fr 2fr",
//                     paddingTop: '24px',
//                     columnGap: '32px'
//                 }}
//             >
//                 <TOC />
//                 <Post {...props} />
//             </Box>
//         )
//     } else {
//         return (
//             <Box
//                 className={styles.blogContent}
//                 sx={{
//                     display: 'grid',
//                     gridTemplateAreas: "body",
//                     gridTemplateColumns: "1fr",
//                     paddingTop: '24px',
//                 }}
//             >
//                 <Post />
//             </Box>
//         )}
// }

//export default function Layout({ children }) {
export default function BlogLayout({ children }) {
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
                <link rel="canonical" href="https://www.relayhawk.com/blog/why-would-a-hacker-target-my-business" />
                <link rel="stylesheet" href="https://use.typekit.net/zab2xie.css" />
                <meta name="title" property="og:title" content="Why would a hacker target my small business?" />
                <meta name="description" property="og:description" content="Learn why a hacker would target a small business rather than a large enterprise." />
                <meta name="url" property="og:url" content="https://www.relayhawk.com/blog/why-would-a-hacker-target-my-business" />
                <meta name="image" property="og:image" content="https://corp-site-git-main-relay-hawk.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fwhy-would-a-hacker-target-my-business.d02207e2.png&w=1920&q=75" />
                <meta name="type" property="og:website" content="website" />

                {/* twitter information */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@relay_hawk" />
                <meta name="twitter:title" content="Why would a hacker target my small business?" />
                <meta name="twitter:description" content="Learn why a hacker would target a small business rather than a large enterprise." />
                <meta name="twitter:image" content="https://corp-site-git-main-relay-hawk.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fwhy-would-a-hacker-target-my-business.d02207e2.png&w=1920&q=75" />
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
                    <Typography variant="h1">Why would a hacker target my small business?</Typography>
                    <Box sx={{ paddingTop: '32px', color: '#2B333B' }}>
                        <Typography>by <b>Justin Massey</b>, <b>Sarina Bloodgood</b></Typography>
                        <Typography>November 8, 2022</Typography>
                    </Box>
                </Box>
                <Box sx={{
                    display: 'flex',
                }}>
                    <Box sx={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', marginLeft: 'auto', marginRight: 'auto', paddingBottom: '128px', }}>
                        <Box sx={{ maxWidth: 1200}} >
                            <Image src={BlogImage} alt="text" layout="responsive" />
                        </Box>
                        { children }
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