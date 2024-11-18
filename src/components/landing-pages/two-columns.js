import { Box } from '@mui/material';
import SectionSocialProof from '@/components/gate';

export default function TwoColumns({ 
    leftColumn, 
    rightColumn,
    spacing = "64px", // Default gap between columns
    className = "", // Optional additional classes
    ...rest // Any additional props
}) {
    return (
        <div className={`flex flex-col w-full ${className}`} {...rest}>
            <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'center', 
                alignItems: 'center' 
            }}>
                <div className="flex flex-col items-center pt-32px pb-64px lg:py-128px px-16px gap-64px">
                    <div className="flex flex-row items-center flex-wrap w-full">
                        {/* Left Column */}
                        <div className="flex flex-col w-full max-w-[460px] lg:max-w-[600px] lg:w-1/2 mx-auto">
                            {leftColumn}
                        </div>
                        
                        {/* Right Column */}
                        <div className="w-full px-4 lg:w-1/2 lg:p-6px">
                            {rightColumn}
                        </div>
                    </div>
                </div>
            </Box>
        </div>
    );
}