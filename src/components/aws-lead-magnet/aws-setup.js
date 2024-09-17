import React from "react";
import Image from "next/image";
import CopyableText from "@/components/aws-lead-magnet/CopyableText";


const OrderedList1 = () => {

  return (
    <div className="w-full">
      <ol className="flex flex-col space-y-3 prose pl-0">
          <ListItem count={1} classname=" whitespace-nowrap">Inside your AWS account, go to the&nbsp;<a className=" text-rh-blue-500" href="https://us-east-1.console.aws.amazon.com/iam/home?region=us-east-1#/roles" target="_blank"> AWS Roles</a>. Click “Create role”. </ListItem>
          <ListItem count={2}>Select "AWS account" as the trusted entity type.</ListItem>
          <ListItem count={3}>
              <div className=" flex flex-col">
                  Configure the following settings, then click next.
                  <ul>
                      <li>AWS Account: Another AWS account</li>
                      <li>
                          <CopyableText text="381491970187" /> {/* Copyable Account Number */}
                        </li>
                  </ul>
              </div>
          </ListItem>
          <ListItem count={4}>On the "Add permissions" page, select the <CopyableText text="SecurityAudit" /> policy, then click next.</ListItem>
          <ListItem count={5}>On the "Name, review, and create" page, set the role name to <CopyableText text="RelayHawkReadOnly" />. Then click "Create role."</ListItem>
      </ol>
    </div>
  );
};


const ListItem = ({ count, children }) => {
  return (
    <li className="text-body-color dark:text-dark-6 flex text-base items-start">
      <span className="bg-rh-blue-500 mr-2.5 flex h-[26px] w-[26px] items-center justify-center rounded-full text-base text-white">
        {count}
      </span>
      <div className="flex-1"> {/* Use div instead of span to allow wrapping */}
        {children}
      </div>
    </li>
  );
};


function AWSSetup(props) {
    return (
        <div className=" flex flex-col w-full items-center justify-center pb-8px">
        <div className=" flex flex-col gap-8px prose w-full center">
            To run a security analysis on your AWS account, you must grant Relay Hawk read-only access to the account's metadata. To do this, you need to create a new AWS role for Relay Hawk to assume.
            <OrderedList1 />
        </div>
            <Image
                src="/images/add-readonly-role.gif"
                alt=""
                width="400"
                height="67"
                unoptimized
            />
            </div>
    );
}

export default AWSSetup