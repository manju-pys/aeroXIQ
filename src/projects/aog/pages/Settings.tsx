import { useState } from "react";
import { AppLayout } from "../components/layout/AppLayout";
import { Card, CardContent,CardHeader,CardTitle,CardDescription} from "../components/ui/card";
import { Tabs, TabsContent,TabsList,TabsTrigger} from "../components/ui/tabs";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Switch } from "../components/ui/switch";
import { Select,SelectContent,SelectItem,SelectTrigger,SelectValue } from "../components/ui/select";
import { Table,TableBody, TableCell,TableHead,TableHeader,TableRow} from "../components/ui/table";
import { Badge } from "../components/ui/badge";
import { toast } from "../hooks/use-toast";
import { User, Bell, Key, Shield, Plus, Trash2, Copy, Eye, EyeOff, Save } from "lucide-react";
import { defaultUserProfile,defaultNotificationSettings,defaultApiKeys,timezones,type UserProfile,type NotificationSetting,type ApiKey } from "../data/settingsData";

const Settings = () => {
  const [profile, setProfile] = useState<UserProfile>(defaultUserProfile);
  const [notifications, setNotifications] = useState<NotificationSetting[]>(defaultNotificationSettings);
  const [apiKeys, setApiKeys] = useState<ApiKey[]>(defaultApiKeys);
  const [showKey, setShowKey] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleProfileChange = (field: keyof UserProfile, value: string) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Profile Updated",
        description: "Your profile settings have been saved successfully.",
      });
    }, 800);
  };

  const handleToggleNotification = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, enabled: !n.enabled } : n))
    );
    toast({
      title: "Notification Updated",
      description: "Your notification preference has been saved.",
    });
  };

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    toast({
      title: "API Key Copied",
      description: "The API key has been copied to your clipboard.",
    });
  };

  const handleRevokeKey = (id: string) => {
    setApiKeys((prev) =>
      prev.map((k) => (k.id === id ? { ...k, status: "revoked" as const } : k))
    );
    toast({
      title: "API Key Revoked",
      description: "The API key has been revoked and can no longer be used.",
      variant: "destructive",
    });
  };

  const handleCreateKey = () => {
    const newKey: ApiKey = {
      id: Date.now().toString(),
      name: `New API Key`,
      key: `ask_new_${Math.random().toString(36).substring(2, 18)}`,
      createdAt: new Date().toISOString().split("T")[0],
      lastUsed: "Never",
      status: "active",
    };
    setApiKeys((prev) => [newKey, ...prev]);
    toast({
      title: "API Key Created",
      description: "Your new API key has been generated. Make sure to copy it now.",
    });
  };

  const groupedNotifications = {
    aog: notifications.filter((n) => n.category === "aog"),
    quotes: notifications.filter((n) => n.category === "quotes"),
    orders: notifications.filter((n) => n.category === "orders"),
    system: notifications.filter((n) => n.category === "system"),
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="api" className="flex items-center gap-2">
              <Key className="h-4 w-4" />
              API Keys
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Security
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Company Profile</CardTitle>
                <CardDescription>Update your organization information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={profile.companyName}
                      onChange={(e) => handleProfileChange("companyName", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactName">Contact Name</Label>
                    <Input
                      id="contactName"
                      value={profile.contactName}
                      onChange={(e) => handleProfileChange("contactName", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => handleProfileChange("email", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={profile.phone}
                      onChange={(e) => handleProfileChange("phone", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={profile.address}
                      onChange={(e) => handleProfileChange("address", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select
                      value={profile.timezone}
                      onValueChange={(v) => handleProfileChange("timezone", v)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {timezones.map((tz) => (
                          <SelectItem key={tz} value={tz}>
                            {tz}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button onClick={handleSaveProfile} disabled={isSaving}>
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? "Saving..." : "Save Changes"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            {Object.entries(groupedNotifications).map(([category, items]) => (
              <Card key={category} className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="capitalize">{category} Notifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {items.map((notification) => (
                    <div
                      key={notification.id}
                      className="flex items-center justify-between py-2 border-b border-border last:border-0"
                    >
                      <div>
                        <p className="font-medium text-foreground">{notification.label}</p>
                        <p className="text-sm text-muted-foreground">{notification.description}</p>
                      </div>
                      <Switch
                        checked={notification.enabled}
                        onCheckedChange={() => handleToggleNotification(notification.id)}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* API Keys Tab */}
          <TabsContent value="api">
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>API Keys</CardTitle>
                  <CardDescription>Manage your API access credentials</CardDescription>
                </div>
                <Button onClick={handleCreateKey} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Generate New Key
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Key</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Last Used</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {apiKeys.map((apiKey) => (
                      <TableRow key={apiKey.id}>
                        <TableCell className="font-medium">{apiKey.name}</TableCell>
                        <TableCell className="font-mono text-sm">
                          {showKey === apiKey.id ? apiKey.key : "••••••••••••••••"}
                        </TableCell>
                        <TableCell>{apiKey.createdAt}</TableCell>
                        <TableCell>{apiKey.lastUsed}</TableCell>
                        <TableCell>
                          <Badge
                            variant={apiKey.status === "active" ? "default" : "destructive"}
                          >
                            {apiKey.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setShowKey(showKey === apiKey.id ? null : apiKey.id)}
                            >
                              {showKey === apiKey.id ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleCopyKey(apiKey.key)}
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                            {apiKey.status === "active" && (
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleRevokeKey(apiKey.id)}
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>Manage your account security preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between py-4 border-b border-border">
                  <div>
                    <p className="font-medium text-foreground">Two-Factor Authentication</p>
                    <p className="text-sm text-muted-foreground">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() =>
                      toast({
                        title: "2FA Setup",
                        description: "Two-factor authentication setup will open in a new window.",
                      })
                    }
                  >
                    Enable 2FA
                  </Button>
                </div>
                <div className="flex items-center justify-between py-4 border-b border-border">
                  <div>
                    <p className="font-medium text-foreground">Change Password</p>
                    <p className="text-sm text-muted-foreground">
                      Update your account password
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() =>
                      toast({
                        title: "Password Change",
                        description: "Password change form will open.",
                      })
                    }
                  >
                    Change Password
                  </Button>
                </div>
                <div className="flex items-center justify-between py-4">
                  <div>
                    <p className="font-medium text-foreground">Session Management</p>
                    <p className="text-sm text-muted-foreground">
                      Sign out of all other active sessions
                    </p>
                  </div>
                  <Button
                    variant="destructive"
                    onClick={() =>
                      toast({
                        title: "Sessions Terminated",
                        description: "All other sessions have been signed out.",
                        variant: "destructive",
                      })
                    }
                  >
                    Sign Out All
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default Settings;
