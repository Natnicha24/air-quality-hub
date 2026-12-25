import { Badge } from "@/components/ui/badge"

interface IPm2_5BadgeStatus{
    pm2_5:number
}

function Pm2_5BadgeStatus({pm2_5}:IPm2_5BadgeStatus){
   if(pm2_5 < 26){
    return <Badge variant="light" color="primary">Very Good</Badge>
   }
   else if(pm2_5 < 51){
    return <Badge variant="light" color="success">Good</Badge>
   }
    else if(pm2_5 < 101){
    return <Badge variant="light" color="gray">Moderate</Badge>
   }
    else if(pm2_5 < 201){
    return <Badge variant="light" color="warning">Unhealthy</Badge>
   }
    else if(pm2_5 > 201){
    return <Badge variant="light" color="error">Very Unhealthy</Badge>
   }
   else {
    return <Badge variant="light" color="gray">-</Badge>
   }
}

export default Pm2_5BadgeStatus