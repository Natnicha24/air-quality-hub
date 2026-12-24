import { Badge } from "@/components/ui/badge"

interface IBadgeStatus{
    pm2_5:number
}

function BadgeStatus({pm2_5}:IBadgeStatus){
   if(pm2_5 < 26){
    return <Badge variant="light" color="primary">Very Good</Badge>
   }
   else if(pm2_5 < 51){
    return <Badge variant="light" color="success">Good</Badge>
   }
   else if(pm2_5 < 99){
    return <Badge variant="light" color="warning">Unhealthy</Badge>
   }
   else {
    return <Badge variant="light" color="error">Very Unhealthy</Badge>
   }
}

export default BadgeStatus