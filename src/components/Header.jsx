import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Container, Form, Button, Nav, Dropdown } from 'react-bootstrap';
import { FaShoppingCart, FaUser, FaSearch } from 'react-icons/fa';
import { getProducts, getCategories } from '../services/api';

const Header = () => {
  const navigate = useNavigate();
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };
  const [searchTerm, setSearchTerm] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredResults, setFilteredResults] = useState({ products: [], categories: [] });
  const searchRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pRes, cRes] = await Promise.all([getProducts(), getCategories()]);
        setProducts(pRes.data.filter(p => !p.isDeleted));
        setCategories(cRes.data.filter(c => !c.isDeleted));
      } catch (error) {
        console.error("Error fetching data for search:", error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredResults({ products: [], categories: [] });
      setShowResults(false);
      return;
    }

    const term = searchTerm.toLowerCase();
    const matchedProducts = products.filter(p => p.name.toLowerCase().includes(term));
    const matchedCategories = categories.filter(c => c.name.toLowerCase().includes(term));

    setFilteredResults({
      products: matchedProducts.slice(0, 6),
      categories: matchedCategories.slice(0, 3)
    });
    setShowResults(true);
  }, [searchTerm, products, categories]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <Navbar bg="danger" variant="dark" expand="lg" sticky="top" className="py-2">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-3">
          VDT Mobile
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">


          <Form 
            className="d-flex flex-grow-1 position-relative me-3" 
            ref={searchRef}
            onSubmit={(e) => {
              e.preventDefault();
              if (filteredResults.products.length > 0) {
                navigate(`/product/${filteredResults.products[0].slug}`);
                setShowResults(false);
                setSearchTerm('');
              } else if (filteredResults.categories.length > 0) {
                navigate(`/category/${filteredResults.categories[0].slug}`);
                setShowResults(false);
                setSearchTerm('');
              }
            }}
          >
            <Form.Control
              type="search"
              placeholder="Bạn cần tìm gì?"
              className="rounded-pill px-4 pe-5"
              aria-label="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => {
                if (searchTerm.trim() !== '') setShowResults(true);
              }}
            />
            <Button variant="link" type="submit" className="position-absolute end-0 text-dark text-decoration-none">
              <FaSearch />
            </Button>

            {showResults && (filteredResults.products.length > 0 || filteredResults.categories.length > 0) && (
              <div className="position-absolute w-100 bg-white border rounded shadow-sm" style={{ top: '100%', left: 0, zIndex: 1000, marginTop: '5px', maxHeight: '400px', overflowY: 'auto' }}>
                {filteredResults.categories.length > 0 && (
                  <div className="p-2 border-bottom">
                    <div className="text-muted small fw-bold mb-1 px-2">DANH MỤC</div>
                    {filteredResults.categories.map(c => (
                      <div 
                        key={`cat-${c.id}`} 
                        className="px-2 py-1 text-dark cursor-pointer rounded"
                        style={{ cursor: 'pointer' }}
                        onClick={() => {
                          navigate(`/category/${c.slug}`);
                          setShowResults(false);
                          setSearchTerm('');
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        {c.name}
                      </div>
                    ))}
                  </div>
                )}
                {filteredResults.products.length > 0 && (
                  <div className="p-2">
                    <div className="text-muted small fw-bold mb-1 px-2">SẢN PHẨM</div>
                    {filteredResults.products.map(p => (
                      <div 
                        key={`prod-${p.id}`} 
                        className="d-flex align-items-center px-2 py-2 text-dark border-bottom cursor-pointer rounded"
                        style={{ cursor: 'pointer' }}
                        onClick={() => {
                          navigate(`/product/${p.slug}`);
                          setShowResults(false);
                          setSearchTerm('');
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <img src={p.thumbnail} alt={p.name} style={{ width: '40px', height: '40px', objectFit: 'contain', marginRight: '10px' }} />
                        <div className="fw-semibold" style={{ fontSize: '0.9rem' }}>{p.name}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </Form>

          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/my-orders" className="d-flex align-items-center me-3 text-white">
              <span style={{ fontSize: '0.9rem' }}>Đơn hàng của tôi</span>
            </Nav.Link>
            <Nav.Link as={Link} to="/cart" className="d-flex align-items-center me-3 text-white btn btn-danger border-white rounded px-3">
              <FaShoppingCart className="fs-5 me-2" />
              <span style={{ fontSize: '0.9rem' }}>Giỏ hàng</span>
            </Nav.Link>
            {user ? (
              <Dropdown align="end">
                <Dropdown.Toggle variant="danger" id="dropdown-basic" className="d-flex align-items-center text-white border-white rounded px-3">
                  <FaUser className="fs-5 me-2" />
                  <span style={{ fontSize: '0.9rem' }}>{user.fullName}</span>
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item as={Link} to="/profile">Thông tin cá nhân</Dropdown.Item>
                  <Dropdown.Item onClick={handleLogout} className="text-danger">Đăng xuất</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              <Nav.Link as={Link} to="/login" className="d-flex align-items-center text-white btn btn-danger border-white rounded px-3">
                <FaUser className="fs-5 me-2" />
                <span style={{ fontSize: '0.9rem' }}>Đăng nhập</span>
              </Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
