import { T } from "../libs/types/common";
import { NextFunction, Request, Response } from "express";
// ============ Future usage ========= //

import MemberService from "../models/Member.service";
import { AdminRequest, LoginInput, MemberInput } from "../libs/types/member";
import { MemberType } from "../libs/enums/member.enum";
import Errors, { HttpCode, Message } from "../libs/Error";

// Adminka BSSR uchun
const memberService = new MemberService();
const adminController: T = {};
// SPA uchun
adminController.goHome = (req: Request, res: Response) => {
  try {
    console.log("entered=> goHome");
    res.render("home");
    // send | json | redirect | end | render
  } catch (err) {
    console.log("Error: goHome =>", err);
    res.redirect("/admin");
  }
};

adminController.getSignup = (req: Request, res: Response) => {
  try {
    console.log("entered=> goSignup");
    res.render("signup");
  } catch (err) {
    console.log("Error, goSignup", err);
    res.redirect("/admin");
  }
};

adminController.getLogin = (req: Request, res: Response) => {
  try {
    console.log("entered=> goLogin");
    res.render("login");
  } catch (err) {
    console.log("Error, goLogin", err);
    res.send(err);
    res.redirect("/admin");
  }
};

adminController.processSignup = async (req: AdminRequest, res: Response) => {
  try {
    console.log("entered=> processSignup");
    console.log(req.body);
    const file = req.file;

    if (!file)
      throw new Errors(HttpCode.BAD_REQUEST, Message.SOMETHING_WENT_WRONG);

    const newMember: MemberInput = req.body;

    newMember.memberImages = file?.path.replace(/\\/g, "/");
    newMember.memberType = MemberType.ADMIN;

    const result = await memberService.processSignup(newMember);
    //   TODO: SESSION : AUTHENTICATION

    req.session.member = result;
    req.session.save(function () {
      res.redirect("/admin/product/all");
    });
  } catch (err) {
    console.log("Error, processSignup", err);
    const message =
      err instanceof Errors ? err.message : Message.SOMETHING_WENT_WRONG;
    res.send(
      `<script> alert("${message}"); window.location.replace('/admin/signup') </script>`,
    );
  }
};

adminController.processLogin = async (req: AdminRequest, res: Response) => {
  try {
    console.log(" processLogin");

    const input: LoginInput = req.body;
    const result = await memberService.processLogin(input);
    //   TODO: SESSION : AUTHENTICATION
    req.session.member = result;
    req.session.save(function () {
      res.redirect("/admin/product/all");
    });
  } catch (err) {
    console.log("Error, processLogin", err);
    const message =
      err instanceof Errors ? err.message : Message.SOMETHING_WENT_WRONG;
    res.send(
      `<script> alert("${message}"); window.location.replace('/admin/login') </script>`,
    );
  }
};

adminController.logout = async (req: AdminRequest, res: Response) => {
  try {
    console.log("logout");
    // console.log("Body:", req.body);
    req.session.destroy(function () {
      res.redirect("/admin");
    });
  } catch (err) {
    console.log("Error, logout", err);
    res.send(err);
  }
};

adminController.getUsers = async (req: AdminRequest, res: Response) => {
  try {
    console.log("getUsers");
    const result = await memberService.getUsers();
    console.log("result:", result);
    res.render("users", { users: result });
  } catch (err) {
    console.log("Error, getUsers", err);
    res.redirect("/admin/login");
  }
};

adminController.updateChosenUser = async (req: AdminRequest, res: Response) => {
  try {
    console.log("updateChosenUser=> CAME");
    const result = await memberService.updateChosenUser(req.body);
    console.log("updateChosenUser:", result);
    res.status(HttpCode.OK).json({ data: result });
  } catch (err) {
    console.log("Error, logout", err);
    if (err instanceof Errors) res.status(err.code).json(err);
    else res.status(Errors.standard.code).json(Errors.standard);
  }
};

adminController.checkAuthSession = async (req: AdminRequest, res: Response) => {
  try {
    console.log(" checkAuthSession");
    if (req.session?.member)
      res.send(`<script> alert("${req.session.member.memberNick}")</script>`);
    else res.send(`<script> alert("${Message.NOT_AUTHENTICATED}") </script>`);
  } catch (err) {
    console.log("Error, checkAuthSession", err);
    res.redirect("/admin");
  }
};

adminController.verifyRestaurant = (
  req: AdminRequest,
  res: Response,
  next: NextFunction,
) => {
  if (req.session?.member?.memberType === MemberType.ADMIN) {
    req.member = req.session.member;
    next();
  } else {
    const message = Message.NOT_AUTHENTICATED;
    res.send(
      `<script> alert("${message}"); window.location.replace("/admin/login") </script>`,
    );
  }
};

export default adminController;
