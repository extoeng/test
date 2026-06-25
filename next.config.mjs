/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Permite que o app seja acessado via IP da rede em desenvolvimento
  // (ex.: emulador/celular), liberando as requisições internas do cliente.
  allowedDevOrigins: ["192.168.0.64"],
};

export default nextConfig;
