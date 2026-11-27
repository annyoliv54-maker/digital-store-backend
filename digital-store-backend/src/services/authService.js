const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const error = (message, status = 400) => Object.assign(new Error(message), { status });
exports.register = async ({ firstname, surname, email, password, confirmPassword } = {}) => {
  if (![firstname, surname, email, password, confirmPassword].every(v => typeof v === 'string' && v.trim())) throw error('Preencha todos os campos obrigatórios.');
  const normalizedEmail = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) throw error('Informe um e-mail válido.');
  if (password !== confirmPassword) throw error('As senhas não conferem.');
  if (password.length < 8) throw error('A senha deve conter pelo menos 8 caracteres.');
  if (password.length > 72) throw error('A senha excede o limite de 72 caracteres aceito pelo bcrypt.');
  if (await User.findOne({ where: { email: normalizedEmail } })) throw error('E-mail já cadastrado.');
  const hashed = await bcrypt.hash(password, 10);
  return User.create({ firstname: firstname.trim(), surname: surname.trim(), email: normalizedEmail, password: hashed });
};
exports.login = async ({ email, password } = {}) => {
  if (!email || !password) throw error('Informe e-mail e senha.');
  const user = await User.findOne({ where: { email: String(email).trim().toLowerCase() } });
  if (!user || !(await bcrypt.compare(password, user.password))) throw error('Credenciais inválidas.', 401);
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) throw error('JWT_SECRET precisa ter pelo menos 32 caracteres configurados.', 500);
  const token = jwt.sign({ id: user.id, email: user.email }, secret, { expiresIn: '8h' });
  return { token, user: { id: user.id, firstname: user.firstname, surname: user.surname, email: user.email } };
};
