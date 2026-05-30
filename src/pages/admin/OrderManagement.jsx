import { useState, useEffect } from 'react';
import { Card, Table, Badge, Button, Form } from 'react-bootstrap';
import { getOrders, updateOrder, createOrderStatusLog } from '../../services/api';
import { toast } from 'react-toastify';

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await getOrders();
      // Sort by newest
      const sorted = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setOrders(sorted);
      setLoading(false);
    } catch (error) {
      console.error(error);
      toast.error('Lỗi tải danh sách đơn hàng');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PENDING': return <Badge bg="warning" text="dark">Chờ xác nhận</Badge>;
      case 'PROCESSING': return <Badge bg="info">Đang xử lý</Badge>;
      case 'SHIPPED': return <Badge bg="primary">Đang giao hàng</Badge>;
      case 'COMPLETED': return <Badge bg="success">Hoàn thành</Badge>;
      case 'CANCELLED': return <Badge bg="danger">Đã hủy</Badge>;
      default: return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const handleStatusChange = async (order, newStatus) => {
    if (order.status === newStatus) return;

    try {
      // 1. Update order
      const updateData = { status: newStatus };
      if (newStatus === 'COMPLETED') {
        updateData.completedAt = new Date().toISOString();
      }
      await updateOrder(order.id, updateData);

      // 2. Create status log
      await createOrderStatusLog({
        orderId: order.id,
        fromStatus: order.status,
        toStatus: newStatus,
        changedBy: 1, // Admin ID
        note: `Admin cập nhật trạng thái sang ${newStatus}`,
        createdAt: new Date().toISOString()
      });

      toast.success(`Cập nhật đơn hàng #${order.id} thành công`);
      fetchOrders(); // Refresh list
    } catch (error) {
      console.error(error);
      toast.error('Lỗi cập nhật trạng thái');
    }
  };

  if (loading) return <div>Đang tải...</div>;

  return (
    <div>
      <h2 className="mb-4 fw-bold">Quản lý Đơn hàng</h2>
      <Card className="border-0 shadow-sm">
        <Card.Body>
          <Table responsive hover>
            <thead className="table-light">
              <tr>
                <th>Mã ĐH</th>
                <th>Khách hàng</th>
                <th>Ngày tạo</th>
                <th>Tổng tiền</th>
                <th>Thanh toán</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="fw-bold">#{order.id}</td>
                  <td>User #{order.userId}</td>
                  <td>{new Date(order.createdAt).toLocaleDateString('vi-VN')}</td>
                  <td className="text-danger fw-bold">{formatPrice(order.finalAmount)}</td>
                  <td>
                    {order.paymentStatus === 'PAID' ? 
                      <Badge bg="success">Đã thanh toán</Badge> : 
                      <Badge bg="warning" text="dark">Chưa thanh toán</Badge>
                    }
                    <div className="text-muted" style={{ fontSize: '0.8rem' }}>{order.paymentMethod}</div>
                  </td>
                  <td>{getStatusBadge(order.status)}</td>
                  <td>
                    <Form.Select 
                      size="sm" 
                      value={order.status}
                      onChange={(e) => handleStatusChange(order, e.target.value)}
                      disabled={order.status === 'COMPLETED' || order.status === 'CANCELLED'}
                      style={{ width: '140px' }}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="PROCESSING">PROCESSING</option>
                      <option value="SHIPPED">SHIPPED</option>
                      <option value="COMPLETED">COMPLETED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </Form.Select>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">Không có đơn hàng nào</td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
};

export default OrderManagement;

