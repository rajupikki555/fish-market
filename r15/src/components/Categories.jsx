import { Grid, Card, CardMedia, CardContent, Typography } from "@mui/material";

const categories = [
  {
    name: "Fresh Fish",
    image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62"
  },
  {
    name: "Prawns",
    image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa"
  },
  {
    name: "Crabs",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"
  },
  {
    name: "Dry Fish",
    image: "https://images.unsplash.com/photo-1565680018434-b513d8b66b05"
  }
];

export default function Categories() {

  return (

    <Grid container spacing={3} sx={{ padding: 4 }}>

      {categories.map((item, index) => (

        <Grid item xs={12} sm={6} md={3} key={index}>

          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 3,
              transition: "0.3s",
              "&:hover": {
                transform: "scale(1.05)"
              }
            }}
          >

            <CardMedia
              component="img"
              height="180"
              image={item.image}
              alt={item.name}
            />

            <CardContent>

              <Typography
                variant="h6"
                align="center"
                fontWeight="bold"
              >
                {item.name}
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      ))}

    </Grid>

  );
}