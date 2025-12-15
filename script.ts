import prisma from "./lib/prisma";

async function insertUser(
  username: string,
  password: string,
  firstName: string,
  lastName: string,
) {
  try {
    const user = await prisma.user.create({
      data: {
        username,
        firstName,
        lastName,
        password,
      },
    });
    console.log("User created: ", user);
  } catch (err) {
    console.log(err);
  }
}

interface UpdateParam {
  firstName: string;
  lastName: string;
}
async function updateUser(
  username: string,
  { firstName, lastName }: UpdateParam,
) {
  try {
    const user = await prisma.user.update({
      where: {
        username: username,
      },
      data: {
        firstName: firstName,
        lastName: lastName,
      },
    });
    console.log("User updated: ", user);
  } catch (err) {
    console.log(err);
  }
}

async function getUser(username: string) {
  try {
    const user = await prisma.user.findFirst({
      where: {
        username: username,
      },
    });
    console.log("User found: ", user);
  } catch (err) {
    console.log(err);
  }
}

// prisma basic crud
