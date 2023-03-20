import Head from 'next/head'
import Image from 'next/image'
import styles from '@/styles/Blog.module.css'
import Box from "@mui/material/Box";
import NavBar from "@/components/navbar";
import {Typography} from "@mui/material";
import Footer from "@/components/footer";
import BlogImage from "public/blog/why-would-a-hacker-target-my-business.png"
import {Facebook, LinkedIn, Twitter} from "@mui/icons-material";
import Link from "@mui/material/Link";


export default function Home() {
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
          gridTemplateRows: '5rem auto auto 10rem',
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
                  <Box
                      className={styles.blogContent}
                      sx={{
                          display: 'grid',
                          gridTemplateAreas: "toc body",
                          gridTemplateColumns: "1fr 2fr",
                          paddingTop: '24px',
                          columnGap: '32px'
                      }}
                  >
                      <Box>
                          <Box sx={{ position: 'sticky', top: 70, display: 'flex', flexDirection: 'column', rowGap: '16px', }} >
                              <Typography><a className={styles.blogNav} href="#a-small-business-analogy">A small business analogy</a></Typography>
                              <Typography><a className={styles.blogNav} href="#why-would-a-hacker-target-your-small-business">So, why would a cybercriminal or hacker potentially target your small business?</a></Typography>
                              <Box sx={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  rowGap: '16px',
                                  paddingLeft: '24px'
                              }}>
                                  <Typography><a className={styles.blogNav} href="#havent-thought-about-cyber-security">You haven’t thought about cybersecurity, or take it seriously</a></Typography>
                                  <Typography><a className={styles.blogNav} href="#victim-by-proxy">You’re a victim, by proxy</a></Typography>
                                  <Typography><a className={styles.blogNav} href="#tunnel">Your small business is a tunnel into larger organizations</a></Typography>
                                  <Typography><a className={styles.blogNav} href="#ransomware">Ransomware against your small business is more likely to succeed</a></Typography>
                                  <Typography><a className={styles.blogNav} href="#customer-data">Your customer data is valuable in larger attacks</a></Typography>
                              </Box>
                              <Typography><a className={styles.blogNav} href="#how-do-i-secure-my-business">How do I secure my business?</a></Typography>
                          </Box>
                      </Box>
                      <Box className={styles.post}>
                          <Box sx={{ display: 'flex', columnGap: '12px' }}>
                              <Link href="https://twitter.com/share?url=https://www.relayhawk.com/blog/why-would-a-hacker-target-my-business"><Twitter></Twitter></Link>
                              <Link href="https://www.linkedin.com/shareArticle?url=https://www.relayhawk.com/blog/why-would-a-hacker-target-my-business"><LinkedIn></LinkedIn></Link>
                              <Link href="https://www.facebook.com/sharer/sharer.php?u=https://www.relayhawk.com/blog/why-would-a-hacker-target-my-business"><Facebook></Facebook></Link>
                          </Box>
                  <h2 id="a-small-business-analogy">A small business analogy</h2>
                  <p className={styles.blogParagraph}>Imagine you’re running a small plumbing business. You’ve spent most of your savings to start, and a lot of time building a loyal customer base. Your storefront is small, containing only a few low-cost plumbing items and the equipment you need to do your job. You receive low foot traffic and know that the neighborhood has a minimal amount of crime, so you decide not to install any security cameras in the store. You never really think about the security of your business, until one day you return to find your business ransacked and burglarized.</p>
                  <p className={styles.blogParagraph}>With every window broken and all of your merchandise and equipment stolen, you remember that you purchased the weakest property insurance policy, and also skipped on business income insurance. You are now out of operation until you can assess the risk, and are financially reliable for most, if not all, of the damage. As a small business owner, you’re already struggling to make ends meet, and this could mean the end of your business.</p>
                  <p className={styles.blogParagraph}>Next door to your business is a small jewelry store. The sparkling gems in the window garner a lot of attention from people on the street. The store is a magnet for the wealthy and famous. The price of one ring in the window is worth the price of all of the merchandise in your store. There are security guards at every door, multiple security cameras inside and outside of the store, and appointment-only viewing for certain items. The place looks like a fortress next to your very small, and now damaged, storefront.</p>
                  <p className={styles.blogParagraph}>With expensive, valuable items right next door, it may seem foolish for a thief to target your small business. What would a thief want with a few plungers and valves? While there are many reasons why a thief may want to steal your items, such as economic hardship, thrill, or addiction, there is always a larger reason why you were their target in the first place.</p>
                  <p className={styles.blogParagraph}>Every day the news highlights another cybercrime against larger organizations, like <a className={styles.blogContent} href="https://arstechnica.com/information-technology/2022/08/the-number-of-companies-caught-up-in-the-twilio-hack-keeps-growing/">the recent 2FA breach that affected password manager LastPass</a>, <a className={styles.blogContent}href="https://9to5mac.com/2022/08/26/doordash-hack/">Doordash's customer contact details exposure</a>, or <a className={styles.blogContent}href="https://www.cnbc.com/2022/08/05/crypto-startup-nomad-offers-10percent-bounty-after-190-million-hack.html">the $190 million loss for crypto startup Nomad</a>. These attacks typically affect millions of users, so they’re top of the news cycle and known. However, each year <a className={styles.blogContent}href="https://www.cnbc.com/2021/08/10/main-street-overconfidence-small-businesses-dont-worry-about-hacking.html">43% of data breaches happen to small businesses</a>. Some firms see an incident response rate of up to 85% for small- and medium-sized businesses each year. These numbers don’t include the copious and dramatically rising amount of malware and ransomware attacks against small business owners, or the dozens of other ways cybercriminals and hackers manipulate owners to gain wealth, power, and attention.</p>
                  <h2 id="why-would-a-hacker-target-your-small-business">So, why would a cybercriminal or hacker potentially target your small business?</h2>
                  <ol>
                      <li id="havent-thought-about-cyber-security"><strong>You haven’t thought about cybersecurity, or take it seriously </strong><br /><br /><a className={styles.blogContent}href="https://www.cnbc.com/2022/05/21/americas-small-businesses-arent-ready-for-a-cyberattack.html">Only 5% of business owners feel that cybersecurity is the biggest risk</a> to their business. With such a small portion of businesses taking cybersecurity seriously, it only makes sense why thieves have started to stake out smaller operations in exchange for the larger. “The large businesses continue to invest in their cybersecurity and enhance their cybersecurity posture,” said FBI Supervisory Special Agent Michael Sohn. “So what the cybercriminals are doing is they’re pivoting, <a className={styles.blogContent}href="https://www.cnbc.com/2022/12/16/fbi-7-billion-lost-in-criminal-hacks-most-victims-small-businesses.html" rel="noopener">they’re evolving and targeting the soft targets, which are the small and medium businesses.</a>”<br /><br /><a className={styles.blogContent}href="https://www.verizon.com/business/resources/reports/dbir/2022-dbir-infographic.pdf">4 out of 5 cybersecurity breaches are attributed to organized crime</a> Highly skilled, trained cybercriminals are always coming up with new ways to exploit small businesses as they aren’t thinking about the threat they’re facing. All day, every day, these criminals operate in social groups to educate and grow their profession. Cybercriminals are some of the savviest people in the world, from former or current government employees to self-trained professionals. By employing <a className={styles.blogContent}href="https://www.bbva.com/en/inside-the-mind-of-a-cybercriminal/">psychological techniques</a>, they gain a maximum benefit from the smallest risk possible. Knowing, understanding, and taking steps to fortify your environment against cybercrime is the first step toward eliminating the threat all together. The more educated and prepared you are, the less chance they will target your organization from the start.<br /><br /></li>
                      <li id="victim-by-proxy"><strong>You’re a victim, by proxy<br /><br /></strong>Larger companies know that hackers will always target their business by proxy of notoriety. Being in the spotlight naturally catches the attention of bad actors, so many of these organizations employ security engineers, spend millions of dollars each year boosting their security posture, and offer <a className={styles.blogContent}href="https://en.wikipedia.org/wiki/Bug_bounty_program">bug bounty programs</a> to minimize the chance of incidents and abuse. Hackers and cybercriminals have shifted to easier targets, like small-to-medium sized businesses, in an attempt to maximize the potential of smaller gains, or find easier pathways into the bigger players.<br /><br /></li>
                      <li id="tunnel"><strong>Your small business is a tunnel into larger organizations</strong><br /><br />As mentioned above, hackers know your small business is a potential stepping stone into larger organizations, and vice versa. Many small businesses rely on third-party software when they cannot afford to employ teams of highly skilled engineers to create custom software. Without complete control over your engineering environment, it is possible that the third-party software you employ contains vulnerabilities. Likewise, hackers can exploit vulnerabilities in your codebase to backdoor into third-party software. The more points of entry combined with a lack of control over an environment, the easier it is for a hacker or cybercriminal to gain entry and <a className={styles.blogContent}href="https://www.businessinsider.com/solarwinds-hack-explained-government-agencies-cyber-security-2020-12?r=MX&amp;IR=T">pass through unnoticed</a>.<br /><br /></li>
                      <li id="ransomware"><strong>Ransomware against your small business is more likely to succeed<br /><br /></strong><a className={styles.blogContent}href="https://www.verizon.com/business/resources/reports/dbir/2022-dbir-infographic.pdf">Ransomware attacks increased by 13% in 2022</a>, the largest jump from year to year in the last five years. Organized cybercriminals are becoming more skilled at siphoning data and money from small businesses through ransomware attacks because they know that small businesses don’t have the time, money, or resources to educate their employees on security. If your small business is attacked, you are more likely to pay the ransom than a large organization who has access to legal and financial recovery options, and cybercriminals are very aware of this.<br /><br /></li>
                      <li id="customer-data"><strong>Your customer data is valuable in larger attacks<br /><br /></strong><a className={styles.blogContent}href="https://blogs.blackberry.com/en/2022/08/h0lygh0st-ransomware">State-sponsored cybercrime</a>involving small businesses is becoming increasingly more common and easier to execute thanks to cryptocurrency. Threatening to publish customer or financial data in return for money is a very common tactic that cybercriminals use. They may do this in a grouped attack against many organizations and institutions at once, making you a target by proxy.</li>
                  </ol>
                  <p className={styles.blogParagraph}>Something as simple as vendor tooling, which helps power your small business, may be your ripest area for security failure. Antiquated technologies may be creating more good than harm. A quick move to full-time remote may have rushed infrastructure review by your IT and security team. An IT vendor may not have taken into account what threats are widely targeting your industry or even think about the threats you may face, at all.</p>
                  <p className={styles.blogParagraph}>Whatever the reason, now is the time to fortify against these attacks. Cyber threats are more prominent than ever for small businesses, with over <a className={styles.blogContent}href="https://www.intel.com/content/www/us/en/business/enterprise-computers/resources/forbes-intel-smb-cybersecurity-report.html">50% of IT decision makers seeing a rise in attacks since the start of the pandemic</a>. That threat will only continue to grow as many businesses shift into remote-first and hybrid work environments with a lack of understanding for tooling, infrastructure, and employee interaction within that environment.</p>
                  <p className={styles.blogParagraph}>While some larger organizations face <a className={styles.blogContent}href="https://www.equifaxbreachsettlement.com/">settlements that may last years after an attack</a>, <a className={styles.blogContent}href="https://www.nytimes.com/2021/07/02/technology/cyberattack-businesses-ransom.html">others have had to shut down permanently</a>, the outcome of a cyber attack is far more likely to be catastrophic if you’re a small business owner. Statistically, <a className={styles.blogContent}href="https://cybersecurityventures.com/60-percent-of-small-companies-close-within-6-months-of-being-hacked/">over 60% of small businesses shutter within 6 months of a cyber attack</a>. While it may never happen to you, the risk far outpaces the benefit of cutting temporary corners. Now is the time to find solutions, before an attack occurs.</p>
                  <h2 id="how-do-i-secure-my-business">How do I secure my business?</h2>
                  <p className={styles.blogParagraph}>While there are many ways to secure your environment on your own, as a small business, you may not have the time, money, and resources to do this. If you need an extra hand, use Relay Hawk to assess your security controls and threats before they even occur.</p>
                  <p className={styles.blogParagraph}>Relay Hawk is a tool that helps secure your business without the need to employ a full-time security expert. Identify misconfigurations early, such as remote desktop servers, backend servers, and databases that should not be exposed to the internet. With always-changing laws, rules, and regulations, Relay Hawk helps you stay on top of compliance requirements like PCI and HIPAA. Secure your internal infrastructure and applications, implement security controls, and more.</p>
                      </Box>
                      </Box>
              </Box>
          </Box>
          {/* Blog 2 */}
          {/*<Box sx={{*/}
          {/*    display: 'flex',*/}
          {/*    padding: '5rem',*/}
          {/*    // backgroundColor: '#f5f5f5',*/}
          {/*}}>*/}
          {/*    <Box sx={{ maxWidth: '1200px', display: 'flex', flexDirection: 'column', marginLeft: 'auto', marginRight: 'auto' }}>*/}
          {/*        <Box>*/}
          {/*            <Image src="/blog/why-would-a-hacker-target-my-business.png" alt="Why would a hacker target my small business?" height="609" width="1200" style={{ paddingRight: '20px'}}/>*/}
          {/*        </Box>*/}
          {/*        <Box sx={{*/}
          {/*            marginTop: '-70px',*/}
          {/*            width: '65%',*/}
          {/*            backgroundColor: '#ffffff'*/}
          {/*        }}>*/}
          {/*            <Typography variant="h1" >Why would a hacker target my small business?</Typography>*/}
          {/*            <Typography sx={{ paddingTop: '1rem' }}>Learn why a hacker would target a small business rather than a large enterprise.</Typography>*/}
          {/*        </Box>*/}
          {/*    </Box>*/}
          {/*</Box>*/}

          <Footer />
      </Box>
      {/*<main className={styles.main}>*/}
      {/*  <div className={styles.description}>*/}
      {/*    <p>*/}
      {/*      Get started by editing&nbsp;*/}
      {/*      <code className={styles.code}>src/pages/index.js</code>*/}
      {/*    </p>*/}
      {/*    <div>*/}
      {/*      <a*/}
      {/*        href="https://vercel.com?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"*/}
      {/*        target="_blank"*/}
      {/*        rel="noopener noreferrer"*/}
      {/*      >*/}
      {/*        By{' '}*/}
      {/*        <Image*/}
      {/*          src="/vercel.svg"*/}
      {/*          alt="Vercel Logo"*/}
      {/*          className={styles.vercelLogo}*/}
      {/*          width={100}*/}
      {/*          height={24}*/}
      {/*          priority*/}
      {/*        />*/}
      {/*      </a>*/}
      {/*    </div>*/}
      {/*  </div>*/}

      {/*  <div className={styles.center}>*/}
      {/*    <Image*/}
      {/*      className={styles.logo}*/}
      {/*      src="/next.svg"*/}
      {/*      alt="Next.js Logo"*/}
      {/*      width={180}*/}
      {/*      height={37}*/}
      {/*      priority*/}
      {/*    />*/}
      {/*    <div className={styles.thirteen}>*/}
      {/*      <Image*/}
      {/*        src="/thirteen.svg"*/}
      {/*        alt="13"*/}
      {/*        width={40}*/}
      {/*        height={31}*/}
      {/*        priority*/}
      {/*      />*/}
      {/*    </div>*/}
      {/*  </div>*/}

      {/*  <div className={styles.grid}>*/}
      {/*    <a*/}
      {/*      href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"*/}
      {/*      className={styles.card}*/}
      {/*      target="_blank"*/}
      {/*      rel="noopener noreferrer"*/}
      {/*    >*/}
      {/*      <h2 className={inter.className}>*/}
      {/*        Docs <span>-&gt;</span>*/}
      {/*      </h2>*/}
      {/*      <p className={inter.className}>*/}
      {/*        Find in-depth information about Next.js features and&nbsp;API.*/}
      {/*      </p>*/}
      {/*    </a>*/}

      {/*    <a*/}
      {/*      href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"*/}
      {/*      className={styles.card}*/}
      {/*      target="_blank"*/}
      {/*      rel="noopener noreferrer"*/}
      {/*    >*/}
      {/*      <h2 className={inter.className}>*/}
      {/*        Learn <span>-&gt;</span>*/}
      {/*      </h2>*/}
      {/*      <p className={inter.className}>*/}
      {/*        Learn about Next.js in an interactive course with&nbsp;quizzes!*/}
      {/*      </p>*/}
      {/*    </a>*/}

      {/*    <a*/}
      {/*      href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"*/}
      {/*      className={styles.card}*/}
      {/*      target="_blank"*/}
      {/*      rel="noopener noreferrer"*/}
      {/*    >*/}
      {/*      <h2 className={inter.className}>*/}
      {/*        Templates <span>-&gt;</span>*/}
      {/*      </h2>*/}
      {/*      <p className={inter.className}>*/}
      {/*        Discover and deploy boilerplate example Next.js&nbsp;projects.*/}
      {/*      </p>*/}
      {/*    </a>*/}

      {/*    <a*/}
      {/*      href="https://vercel.com/new?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"*/}
      {/*      className={styles.card}*/}
      {/*      target="_blank"*/}
      {/*      rel="noopener noreferrer"*/}
      {/*    >*/}
      {/*      <h2 className={inter.className}>*/}
      {/*        Deploy <span>-&gt;</span>*/}
      {/*      </h2>*/}
      {/*      <p className={inter.className}>*/}
      {/*        Instantly deploy your Next.js site to a shareable URL*/}
      {/*        with&nbsp;Vercel.*/}
      {/*      </p>*/}
      {/*    </a>*/}
      {/*  </div>*/}
      {/*</main>*/}
    </>
  )
}
