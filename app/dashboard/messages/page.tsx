"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Mail, Send, User } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { Textarea } from "@/components/ui/textarea"

const messages = [
  {
    id: 1,
    sender: "Dr. Abhinav Raghav",
    recipient: "You",
    subject: "Follow-up Details",
    body: "Please remember to take your medication and schedule a follow-up next week.",
    date: "April 10, 2025",
    type: "inbox",
  },
  {
    id: 2,
    sender: "Dr. Avnish Shakya",
    recipient: "You",
    subject: "Lab Report Update",
    body: "Your recent lab reports are normal. Let's continue with the current treatment.",
    date: "April 8, 2025",
    type: "inbox",
  },
  {
    id: 3,
    sender: "You",
    recipient: "Dr. Poonam Shrivastav",
    subject: "Eye Irritation Issue",
    body: "I’ve been experiencing redness and irritation in my eyes again. What should I do?",
    date: "April 6, 2025",
    type: "sent",
  },
]

export default function MessagesPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredInbox = messages.filter(
    (msg) =>
      msg.type === "inbox" &&
      (msg.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.body.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const filteredSent = messages.filter(
    (msg) =>
      msg.type === "sent" &&
      (msg.recipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.body.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Messages</h2>
          <p className="text-muted-foreground">Check your inbox and sent messages</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/messages/compose">
            <Send className="mr-2 h-4 w-4" />
            Compose Message
          </Link>
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search messages..."
          className="pl-8"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <Tabs defaultValue="inbox" className="space-y-4">
        <TabsList>
          <TabsTrigger value="inbox">Inbox ({filteredInbox.length})</TabsTrigger>
          <TabsTrigger value="sent">Sent ({filteredSent.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="inbox" className="space-y-4">
          {filteredInbox.length > 0 ? (
            filteredInbox.map((msg) => <MessageCard key={msg.id} message={msg} />)
          ) : (
            <EmptyState
              title="No messages found"
              description="You have no messages in your inbox"
            />
          )}
        </TabsContent>

        <TabsContent value="sent" className="space-y-4">
          {filteredSent.length > 0 ? (
            filteredSent.map((msg) => <MessageCard key={msg.id} message={msg} />)
          ) : (
            <EmptyState
              title="No sent messages"
              description="Messages you send will appear here"
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

function MessageCard({ message }: { message: any }) {
  return (
    <Card>
      <CardContent className="p-6 space-y-2">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-primary" />
            <h3 className="font-medium">{message.type === "inbox" ? message.sender : message.recipient}</h3>
          </div>
          <span className="text-sm text-muted-foreground">{message.date}</span>
        </div>
        <p className="text-base font-semibold">{message.subject}</p>
        <p className="text-sm text-muted-foreground">{message.body}</p>
        <div className="text-right">
          <Button variant="outline" size="sm" asChild>
            <Link href={`/dashboard/messages/${message.id}`}>View Message</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function EmptyState({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center p-6 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
          <Mail className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="mt-4 text-lg font-medium">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}
