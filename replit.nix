{ pkgs }:
{
  deps = [
    pkgs.nodejs_20
    pkgs.git
    pkgs.python311
    pkgs.uv
  ];
}