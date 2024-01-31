import StatusIcon from "@/pages/tools/components/StatusIcon";

const checkConfig = {
    SPF: {
        none: {
            message: "Your domain does not have an SPF record.",
            bgColorClass: "bg-rh-red-700",
            icon: <StatusIcon Icon="exclamation-triangle" />
        },
        pass: {
            message: "Your email passed the SPF check.",
            bgColorClass: "bg-rh-green-700",
            icon: <StatusIcon Icon="check-circle" />,
        },
        softfail: {
            message: "Your email failed the SPF check.",
            bgColorClass: "bg-rh-red-700",
            icon: <StatusIcon Icon="exclamation-triangle" />
        },
        fail: {
            message: "Your email failed the SPF check.",
            bgColorClass: "bg-rh-red-700",
            icon: <StatusIcon Icon="exclamation-triangle" />
        },
        loading: {
            message: "Waiting for SPF check...",
            bgColorClass: "bg-rh-blue-500",
            icon: <StatusIcon Icon="spinner" />
        },
    },
    DKIM: {
        pass: {
            message: "Your email passed the DKIM check.",
            bgColorClass: "bg-rh-green-700",
            icon: <StatusIcon Icon="check-circle" />,
        },
        fail: {
            message: "Your email failed the DKIM check.",
            bgColorClass: "bg-rh-red-700",
            icon: <StatusIcon Icon="exclamation-triangle" />
        },
        loading: {
            message: "Waiting for DKIM check...",
            bgColorClass: "bg-rh-blue-500",
            icon: <StatusIcon Icon="spinner" />
        },
    },
    DMARC: {
        pass: {
            message: "Your email passed the DMARC check.",
            bgColorClass: "bg-rh-green-700",
            icon: <StatusIcon Icon="check-circle" />,
        },
        fail: {
            message: "Your email failed the DMARC check.",
            bgColorClass: "bg-rh-red-700",
            icon: <StatusIcon Icon="exclamation-triangle" />
        },
        none: {
            message: "Your domain does not have a DMARC policy.",
            bgColorClass: "bg-orange-700",
            icon: <StatusIcon Icon="exclamation-triangle" />
        },
        loading: {
            message: "Waiting for DMARC check...",
            bgColorClass: "bg-rh-blue-500",
            icon: <StatusIcon Icon="spinner" />
        },
    },
};

export default checkConfig;