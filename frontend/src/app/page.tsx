import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <Card>
        <CardContent>
          <h1 className="text-foreground">Discover Your Coffee</h1>
          <p className="text-muted-foreground">Experience specialty coffee.</p>
          <h1 className="text-foreground">قهوه ات رو پیدا کن</h1>
          <p className="text-muted-foreground">قهوه خاص خود را تجربه کنید.</p>
        </CardContent>
      </Card>

      <Input placeholder="نام و نام خانوادگی :"></Input>

      <Button>Explore Coffee</Button>

      <Button variant="outline">Learn More</Button>
    </div>
  );
}
