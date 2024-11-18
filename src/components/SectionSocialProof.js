import Image from "next/image";
import Link from "next/link";
import { Box } from "@mui/material";

export default function SectionSocialProof(){
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  backgroundColor: '#ffffff'  }}>
            <div className="flex flex-col max-w-[800px] py-64px">
                <div className=" flex flex-col gap-48px max-w-800">
                    <h2 className="text-3xl font-bold text-rh-blue-900 sm:text-4xl xl:text-3xl text-center">Companies that trust Relay Hawk</h2>
                    <Box sx={{ display: 'flex', flexDirection: 'row', gap: '64px', alignItems: 'center', justifyContent: 'center', width: '100%', flexWrap: 'wrap' }}>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://callcenterusa.com/">
                                <Image src="/images/customers/callcenterusa.png" alt="Call Center USA" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://alwaysanswer.com/">
                                <Image src="/images/customers/alwaysanswer.webp" alt="Always Answer" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://www.directlineinc.com/">
                                <Image src="/images/customers/direct_line.png" alt="Direct Line Tele Response" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://www.ambscallcenter.com/">
                                <Image src="/images/customers/ambs.svg" alt="Ambs Call Center" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://www.advantagetelemessaging.com">
                                <Image src="/images/customers/atm.png" alt="Advantage TeleMessaging" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://asuperiorcontactcenter.com/">
                                <Image src="/images/customers/ascc.webp" alt="ASuperior Contact Center" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                    </Box>
                </div>
                {/*<LetsTalk />*/}
            </div>
        </Box>
    )
}