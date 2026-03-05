import prisma from "../config/prisma.js";

export async function createUser(data) {
  const user = await prisma.user.create({
    data: {
      fullName: data.fullName,
      email: data.email,
      password: data.password,
      phone: data.phone,
      birthDate: data.birthDate,
      address: data.address,
    },
  });

  return user;
}

export async function listUsers() {
  return prisma.user.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
}
