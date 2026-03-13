import { Grid, Typography } from "@mui/material";
import FishCard from "../components/FishCard";

export default function Home() {
  return (
    <div style={{ padding: 20 }}>

      <Typography variant="h4" gutterBottom>
        Fresh Fish Available
      </Typography>

      <Grid container>
        <FishCard name="Salmon Fish" price="500" />
        <FishCard name="Tuna Fish" price="400" />
        <FishCard name="King Fish" price="650" />
        <FishCard name="Prawns" price="700" />
      </Grid>

    </div>
  );
}