import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings, Save } from "lucide-react";

export default function SettingsPage() {
    return (
        <>
            <PageHeader
                title="Settings"
                description="Manage application settings, integrations, and configurations."
                icon={Settings}
            />
            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>AI & Model Configuration</CardTitle>
                        <CardDescription>
                            Configure the generative AI models used for report summaries and other features.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4 max-w-2xl">
                             <div className="space-y-2">
                                <Label htmlFor="api-key">Google AI API Key</Label>
                                <Input id="api-key" type="password" placeholder="Enter your API Key" defaultValue="************" />
                                <p className="text-xs text-muted-foreground">
                                    Your API key is stored securely and is only used to communicate with the AI model provider.
                                </p>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="model-select">Primary Generative Model</Label>
                                <Select defaultValue="gemini-2.0-flash">
                                    <SelectTrigger id="model-select">
                                        <SelectValue placeholder="Select a model" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="gemini-2.0-flash">Gemini 2.0 Flash (Recommended)</SelectItem>
                                        <SelectItem value="gemini-1.5-pro">Gemini 1.5 Pro</SelectItem>
                                        <SelectItem value="gemini-1.5-flash">Gemini 1.5 Flash</SelectItem>
                                    </SelectContent>
                                </Select>
                                 <p className="text-xs text-muted-foreground">
                                    This model will be used for generating executive summaries and other text-based content.
                                </p>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="border-t px-6 py-4">
                        <Button>
                            <Save className="mr-2 h-4 w-4" />
                            Save Settings
                        </Button>
                    </CardFooter>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Notification Systems</CardTitle>
                        <CardDescription>
                            This section is under construction. Future settings for email alerts and other notification channels will be configured here.
                        </Description>
                    </CardHeader>
                </Card>
            </div>
        </>
    );
}
