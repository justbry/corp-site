import React, {useState} from "react";
import {CheckIcon} from "@heroicons/react/20/solid";
import {DocumentDuplicateIcon} from "@heroicons/react/24/outline";

const CopyableText = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
    });
  };

  return (
    <div className="inline-flex items-center">
      <span>{text}</span>
      <button onClick={copyToClipboard} className="ml-4px flex items-center">
        {copied ? (
          <CheckIcon className="h-5 w-5 text-green-500" />
        ) : (
          <DocumentDuplicateIcon className="h-5 w-5 text-gray-500 hover:text-gray-700" />
        )}
      </button>
    </div>
  );
};

export default CopyableText;