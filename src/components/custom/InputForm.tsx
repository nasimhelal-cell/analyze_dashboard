'use client'
import { Input } from "@/components/ui/input";
import { ASK } from "@/utils";
import { ChangeEvent, useState } from "react";
import { Button } from "../ui/button";
import axios from "axios";

export default function InputForm() {
    const [userInput, setUserInput] = useState<string>('');


    async function handleSubmit(e: any) {
        e.preventDefault();

        const newRes = await ASK(userInput);
        console.log(JSON.parse(newRes))
        const response = await axios.get("/api/user?aiRes="+newRes);

        console.log("Saved to backend:", response.data);

    }

    return (
        <form onSubmit={handleSubmit}>
            <Input placeholder="ask me anything" value={userInput} onChange={(e: ChangeEvent<HTMLInputElement>) => setUserInput(e.target.value)} />
            <Button type="submit" >ask</Button>
        </form>
    )
}