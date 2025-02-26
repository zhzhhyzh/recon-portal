import { PlusSquareIcon } from "@chakra-ui/icons";
import { Box, Text, useBoolean } from "@chakra-ui/react";
import { IoAddOutline, IoRemoveOutline } from "react-icons/io5";

import { useState } from "react";
import Colors from "@app/constants/Colors";
import SignInForm from "@app/components/forms/SignInForm";
import Card from "@app/components/common/Card/Card";
import SignUpForm from "@app/components/forms/SignUpForm";

export default function Root() {
  const [isSignUp, setIsSignUp] = useBoolean()

  return (
    <div className="flex flex-col items-center justify-center w-full h-full" style={{
      minHeight: '70vh'
    }}>
      <Box minWidth={"350px"} >
        <Card p={5}>
          <Text textAlign='center' fontSize='4xl' my={8} >LOGO</Text>
          {!isSignUp && <SignInForm toggleForm={setIsSignUp.toggle} />}
          {isSignUp && <SignUpForm toggleForm={setIsSignUp.toggle} />}
        </Card>
      </Box>
    </div>
  );
}
