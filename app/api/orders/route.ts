import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/utils/connect";
import { auth } from "@/utils/auth";

// FETCH ALL ORDERS
export const GET = async (req: NextRequest) => {
  const session = await auth();
  if (session) {
    try {
      if (session.user.isAdmin) {
        const orders = prisma.order.findMany();
        return new NextResponse(JSON.stringify(orders), { status: 200 });
      }
      const orders = await prisma.order.findMany({
        where: { userEmail: session.user.email! },
      });
      return NextResponse.json(orders, { status: 200 });
    } catch (err) {
      console.log(err);
      return new NextResponse(
        JSON.stringify({ message: "something went wrong" }),
        { status: 500 },
      );
    }
  } else {
    return new NextResponse(
      JSON.stringify({ message: "You are not authenticated!" }),
      { status: 401 },
    );
  }
};
