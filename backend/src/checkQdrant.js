const { client } = require("./services/vectorService");

async function check() {
  try {
    const result = await client.count(
      "documents",
      {
        exact: true,
      }
    );

    console.log("Vectors stored:", result.count);

  } catch (error) {
    console.error(error);
  }
}

check();
