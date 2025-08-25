// import { NextRequest, NextResponse } from 'next/server';
// import Stripe from 'stripe';

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
//   apiVersion: '2025-07-30.basil', // Updated to the latest version
// });

// export async function POST(request: NextRequest) {
//   try {
//     const { items } = await request.json();

//     const lineItems = items.map((item: any) => ({
//       price_data: {
//         currency: 'usd',
//         product_data: {
//           name: `${item.product.name} (Size ${item.size})`,
//           images: [item.product.image],
//         },
//         unit_amount: item.product.price,
//       },
//       quantity: item.quantity,
//     }));

//     const session = await stripe.checkout.sessions.create({
//       payment_method_types: ['card'],
//       line_items: lineItems,
//       mode: 'payment',
//       success_url: `${process.env.NEXT_PUBLIC_DOMAIN}/success?session_id={CHECKOUT_SESSION_ID}`,
//       cancel_url: `${process.env.NEXT_PUBLIC_DOMAIN}/`,
//     });

//     return NextResponse.json({ sessionId: session.id });
//   } catch (error) {
//     console.error('Error creating checkout session:', error);
//     return NextResponse.json(
//       { error: 'Error creating checkout session' },
//       { status: 500 }
//     );
//   }
// }

import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-07-30.basil', // Use a stable API version
});

export async function POST(request: NextRequest) {
  try {
    const { items } = await request.json();

    // Create line items with dynamic pricing (no need for pre-created price IDs)
    const lineItems = items.map((item: any) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: `${item.product.name} (Size ${item.size})`,
          description: item.product.description,
          images: [], // Remove images for now since they're placeholder URLs
        },
        unit_amount: item.product.price, // Price in cents
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_DOMAIN || 'http://localhost:3000'}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_DOMAIN || 'http://localhost:3000'}/`,
      billing_address_collection: 'required',
    });

    return NextResponse.json({ sessionId: session.id });
  } catch (error: any) {
    console.error('Detailed Stripe error:', error);
    return NextResponse.json(
      { 
        error: 'Error creating checkout session',
        details: error.message 
      },
      { status: 500 }
    );
  }
}
