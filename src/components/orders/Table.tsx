import { getBlurDataUrl, numberFormat } from "@/utils/Helper";
import Paginate from "../Paginate";
import Image from "next/image";
import { getFetch } from "@/utils/Fetch";

interface OrderType {
    id: number,
    status: string,
    payment_status: string,
    paying_amount: number,
    created_at: string,
    order_items: {
        id: number,
        product_primary_image: string,
        product_name: string,
        price: number,
        quantity: number,
        subtotal: number
    }[],
}

export default async function Table({ param }: { param: string }) {

    const data = await getFetch(`/orders?${param}`);

    return (
        <>
            <div className="table-responsive">
                <table className="table align-middle">
                    <thead>
                        <tr>
                            <th>شماره سفارش</th>
                            <th>وضعیت</th>
                            <th>وضعیت پرداخت</th>
                            <th>مبلغ پرداختی</th>
                            <th>تاریخ ایجاد</th>
                            <th>محصولات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.orders.map((order: OrderType) => (
                            <tr key={order.id}>
                                <td>{order.id}</td>
                                <td>{order.status}</td>
                                <td  className={order.payment_status === 'موفق' ? 'text-success' : 'text-danger'}>{order.payment_status}</td>
                                <td className="text-warning">{numberFormat(order.paying_amount)} تومان</td>
                                <td>{order.created_at}</td>
                                <td>
                                    <button type="button" data-bs-target={`#modal-${order.id}`} className="btn btn-sm btn-dark" data-bs-toggle="modal">
                                        نمایش
                                    </button>

                                    <div className="modal fade" id={`modal-${order.id}`}>
                                        <div className="modal-dialog modal-lg">
                                            <div className="modal-content">
                                                <div className="modal-header">
                                                    <h6 className="modal-title">محصولات سفارش
                                                        شماره {order.id}</h6>
                                                    <button type="button" className="btn-close" data-bs-dismiss="modal"
                                                        aria-label="Close"></button>
                                                </div>
                                                <div className="modal-body">
                                                    <table className="table align-middle">
                                                        <thead>
                                                            <tr>
                                                                <th>محصول</th>
                                                                <th>نام</th>
                                                                <th>قیمت</th>
                                                                <th>تعداد</th>
                                                                <th>قیمت کل</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {order.order_items.map((item) => (
                                                                <tr key={item.id}>
                                                                    <th>
                                                                        <Image src={item.product_primary_image} placeholder="blur" blurDataURL={getBlurDataUrl()} width={80} height={53} alt="image-product" />
                                                                    </th>
                                                                    <td className="fw-bold">{item.product_name}</td>
                                                                    <td>{numberFormat(item.price)} تومان</td>
                                                                    <td>
                                                                        {item.quantity}
                                                                    </td>
                                                                    <td>{numberFormat(item.subtotal)} تومان</td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Paginate links={data.meta.links} />
        </>
    );
}