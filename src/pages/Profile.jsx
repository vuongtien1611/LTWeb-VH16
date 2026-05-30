import { useState, useEffect } from 'react';
import { Container, Card, Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { updateUser } from '../services/api';
import { toast } from 'react-toastify';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
      return;
    }
    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);
    setFormData({
      fullName: parsedUser.fullName || '',
      email: parsedUser.email || '',
      phone: parsedUser.phone || '',
      password: parsedUser.password || ''
    });
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.password) {
      toast.warning('Vui lòng nhập đầy đủ họ tên và mật khẩu!');
      return;
    }

    setLoading(true);
    try {
      const updatedData = {
        ...user,
        ...formData
      };

      const res = await updateUser(user.id, updatedData);
      
      // Update local storage
      localStorage.setItem('user', JSON.stringify(res.data));
      setUser(res.data);
      
      toast.success('Cập nhật thông tin cá nhân thành công!');
    } catch (error) {
      console.error(error);
      toast.error('Có lỗi xảy ra khi cập nhật!');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <Container className="py-5" style={{ maxWidth: '600px' }}>
      <Card className="shadow-sm border-0">
        <Card.Header className="bg-white py-3 border-bottom text-center">
          <h4 className="fw-bold mb-0">Thông tin cá nhân</h4>
        </Card.Header>
        <Card.Body className="p-4">
          <Form onSubmit={handleUpdate}>
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold text-muted">Tên đăng nhập</Form.Label>
              <Form.Control 
                type="text" 
                value={user.username}
                disabled
                className="bg-light"
              />
              <Form.Text className="text-muted">
                Tên đăng nhập không thể thay đổi.
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Họ và tên <span className="text-danger">*</span></Form.Label>
              <Form.Control 
                type="text" 
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Mật khẩu <span className="text-danger">*</span></Form.Label>
              <Form.Control 
                type="password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Email</Form.Label>
              <Form.Control 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">Số điện thoại</Form.Label>
              <Form.Control 
                type="text" 
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </Form.Group>

            <Button 
              variant="danger" 
              type="submit" 
              className="w-100 fw-bold py-2"
              disabled={loading}
            >
              {loading ? 'Đang lưu...' : 'LƯU THAY ĐỔI'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Profile;
