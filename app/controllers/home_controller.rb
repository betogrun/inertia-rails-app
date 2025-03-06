class HomeController < ApplicationController
  def index
    render inertia: "Home/Index", props: { message: "Welcome to my Inertia Rails app!" }
  end
end
